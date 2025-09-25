import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema, insertContactInquirySchema, insertProductSchema } from "@shared/schema";
import { seedProducts } from "./seed";
import Stripe from "stripe";

// Initialize Stripe with secret key - from Stripe integration
if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Stripe payment route for one-time payments - from Stripe integration
  app.post("/api/create-payment-intent", async (req, res) => {
    try {
      const { orderId } = req.body;
      
      if (!orderId) {
        return res.status(400).json({ message: "Order ID is required" });
      }

      // Fetch order from storage to get server-side calculated total
      const order = await storage.getOrder(orderId);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }

      // Use server-side total - never trust client
      const serverTotal = parseFloat(order.total);
      
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(serverTotal * 100), // Convert to cents
        currency: "usd",
        metadata: {
          orderId: order.id,
          orderNumber: order.orderNumber
        }
      });

      // Update order with payment intent ID
      const updated = await storage.updateOrderPaymentIntent(orderId, paymentIntent.id);
      if (!updated) {
        return res.status(404).json({ message: "Order not found" });
      }

      res.json({ 
        clientSecret: paymentIntent.client_secret,
        amount: serverTotal 
      });
    } catch (error: any) {
      console.error('Error creating payment intent:', error);
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // Create order endpoint
  app.post("/api/orders", async (req, res) => {
    try {
      const orderData = insertOrderSchema.parse(req.body);
      
      // Check inventory availability for all items
      for (const item of orderData.items) {
        const availability = await storage.checkProductAvailability(item.id, item.quantity);
        if (!availability.available) {
          return res.status(400).json({ 
            message: `Insufficient stock for ${item.name}. Available: ${availability.availableQuantity}, Requested: ${item.quantity}` 
          });
        }
      }
      
      // Generate unique order number
      const orderNumber = `AT-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
      
      // Create the order
      const order = await storage.createOrder({
        ...orderData,
        orderNumber
      });

      // Reserve inventory for all items
      for (const item of orderData.items) {
        const reserved = await storage.reserveInventory(item.id, item.quantity, order.id);
        if (!reserved) {
          // This shouldn't happen due to earlier check, but handle it gracefully
          console.error(`Failed to reserve inventory for product ${item.id} in order ${order.id}`);
        }
      }

      res.json(order);
    } catch (error: any) {
      console.error('Error creating order:', error);
      res.status(400).json({ message: "Error creating order: " + error.message });
    }
  });

  // Get order by ID
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error: any) {
      console.error('Error fetching order:', error);
      res.status(500).json({ message: "Error fetching order: " + error.message });
    }
  });

  // Get order by order number
  app.get("/api/orders/number/:orderNumber", async (req, res) => {
    try {
      const order = await storage.getOrderByNumber(req.params.orderNumber);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json(order);
    } catch (error: any) {
      console.error('Error fetching order:', error);
      res.status(500).json({ message: "Error fetching order: " + error.message });
    }
  });

  // Update order status
  app.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      
      // Validate status value
      const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid status value" });
      }
      
      const updated = await storage.updateOrderStatus(req.params.id, status);
      
      if (!updated) {
        return res.status(404).json({ message: "Order not found" });
      }
      
      res.json({ success: true });
    } catch (error: any) {
      console.error('Error updating order status:', error);
      res.status(500).json({ message: "Error updating order status: " + error.message });
    }
  });

  // Create contact inquiry
  app.post("/api/contact", async (req, res) => {
    try {
      const inquiryData = insertContactInquirySchema.parse(req.body);
      const inquiry = await storage.createContactInquiry(inquiryData);
      res.json(inquiry);
    } catch (error: any) {
      console.error('Error creating contact inquiry:', error);
      res.status(400).json({ message: "Error creating contact inquiry: " + error.message });
    }
  });

  // Get all contact inquiries
  app.get("/api/contact", async (req, res) => {
    try {
      const inquiries = await storage.getContactInquiries();
      res.json(inquiries);
    } catch (error: any) {
      console.error('Error fetching contact inquiries:', error);
      res.status(500).json({ message: "Error fetching contact inquiries: " + error.message });
    }
  });

  // Stripe webhook to handle payment confirmations
  app.post("/api/stripe/webhook", express.raw({ type: 'application/json' }), async (req, res) => {
    try {
      const sig = req.headers['stripe-signature'] as string;
      
      // For production, set STRIPE_WEBHOOK_SECRET and verify signature
      // const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
      
      // For now, parse the event directly (development only)
      const event = JSON.parse(req.body.toString());

      if (event.type === 'payment_intent.succeeded') {
        const paymentIntent = event.data.object;
        const orderId = paymentIntent.metadata?.orderId;
        
        if (orderId) {
          const updated = await storage.updateOrderStatus(orderId, 'processing');
          if (updated) {
            console.log(`Order ${orderId} payment confirmed via webhook`);
            
            // Process inventory sale for all items in the order
            const order = await storage.getOrder(orderId);
            if (order) {
              for (const item of order.items) {
                const processed = await storage.processInventorySale(item.id, item.quantity, orderId);
                if (processed) {
                  console.log(`Processed inventory sale for product ${item.id}, quantity: ${item.quantity}`);
                } else {
                  console.error(`Failed to process inventory sale for product ${item.id} in order ${orderId}`);
                }
              }
            }
          } else {
            console.warn(`Order ${orderId} not found for payment confirmation`);
          }
        }
      }

      res.json({ received: true });
    } catch (error: any) {
      console.error('Webhook error:', error);
      res.status(400).json({ message: "Webhook error: " + error.message });
    }
  });

  // Order confirmation page route
  app.get("/api/orders/:id/confirmation", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ message: "Order not found" });
      }
      res.json({ order, confirmed: order.status !== 'pending' });
    } catch (error: any) {
      console.error('Error fetching order confirmation:', error);
      res.status(500).json({ message: "Error fetching order confirmation: " + error.message });
    }
  });

  // Product management routes
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getAllProducts();
      res.json(products);
    } catch (error: any) {
      console.error('Error fetching products:', error);
      res.status(500).json({ message: "Error fetching products: " + error.message });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error: any) {
      console.error('Error fetching product:', error);
      res.status(500).json({ message: "Error fetching product: " + error.message });
    }
  });

  app.get("/api/products/:id/availability", async (req, res) => {
    try {
      const quantity = parseInt(req.query.quantity as string) || 1;
      const availability = await storage.checkProductAvailability(req.params.id, quantity);
      res.json(availability);
    } catch (error: any) {
      console.error('Error checking product availability:', error);
      res.status(500).json({ message: "Error checking product availability: " + error.message });
    }
  });

  app.post("/api/products", async (req, res) => {
    try {
      const productData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(productData);
      res.json(product);
    } catch (error: any) {
      console.error('Error creating product:', error);
      res.status(400).json({ message: "Error creating product: " + error.message });
    }
  });

  app.patch("/api/products/:id/stock", async (req, res) => {
    try {
      const { stockQuantity, reservedQuantity } = req.body;
      
      if (typeof stockQuantity !== 'number' || stockQuantity < 0) {
        return res.status(400).json({ message: "Valid stock quantity is required" });
      }

      const updated = await storage.updateProductStock(req.params.id, stockQuantity, reservedQuantity);
      
      if (!updated) {
        return res.status(404).json({ message: "Product not found" });
      }
      
      res.json({ success: true });
    } catch (error: any) {
      console.error('Error updating product stock:', error);
      res.status(500).json({ message: "Error updating product stock: " + error.message });
    }
  });

  // Inventory movement routes
  app.get("/api/products/:id/inventory-history", async (req, res) => {
    try {
      const history = await storage.getProductInventoryHistory(req.params.id);
      res.json(history);
    } catch (error: any) {
      console.error('Error fetching inventory history:', error);
      res.status(500).json({ message: "Error fetching inventory history: " + error.message });
    }
  });

  // Health check endpoint for deployment monitoring
  app.get("/health", (req, res) => {
    res.status(200).json({ 
      status: "ok", 
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  });

  // Manual seeding endpoint for admin use
  app.post("/api/admin/seed", async (req, res) => {
    try {
      const result = await seedProducts();
      res.json({ 
        success: true, 
        message: "Products seeded successfully",
        product: result
      });
    } catch (error: any) {
      console.error('Manual seeding error:', error);
      res.status(500).json({ 
        success: false, 
        message: "Error seeding products: " + error.message 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
