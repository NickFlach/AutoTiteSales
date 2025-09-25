import type { Express } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema, insertContactInquirySchema } from "@shared/schema";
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
      
      // Generate unique order number
      const orderNumber = `AT-${Date.now()}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
      
      const order = await storage.createOrder({
        ...orderData,
        orderNumber
      });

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

  const httpServer = createServer(app);
  return httpServer;
}
