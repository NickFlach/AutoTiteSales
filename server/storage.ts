import { 
  type User, 
  type InsertUser,
  type Order,
  type InsertOrder,
  type ContactInquiry,
  type InsertContactInquiry,
  type Product,
  type InsertProduct,
  type InventoryMovement,
  type InsertInventoryMovement,
  users,
  orders,
  contactInquiries,
  products,
  inventoryMovements
} from "@shared/schema";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq, sql } from "drizzle-orm";

const dbSql = neon(process.env.DATABASE_URL!);
const db = drizzle(dbSql);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Order management
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByNumber(orderNumber: string): Promise<Order | undefined>;
  updateOrderStatus(id: string, status: string): Promise<boolean>;
  updateOrderPaymentIntent(id: string, paymentIntentId: string): Promise<boolean>;
  
  // Contact inquiries
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getContactInquiries(): Promise<ContactInquiry[]>;
  updateContactInquiryStatus(id: string, status: string): Promise<void>;
  
  // Product management
  createProduct(product: InsertProduct): Promise<Product>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductBySku(sku: string): Promise<Product | undefined>;
  getAllProducts(): Promise<Product[]>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<boolean>;
  updateProductStock(id: string, stockQuantity: number, reservedQuantity?: number): Promise<boolean>;
  checkProductAvailability(id: string, requestedQuantity: number): Promise<{ available: boolean; availableQuantity: number }>;
  
  // Inventory management
  createInventoryMovement(movement: InsertInventoryMovement): Promise<InventoryMovement>;
  getProductInventoryHistory(productId: string): Promise<InventoryMovement[]>;
  reserveInventory(productId: string, quantity: number, orderId?: string): Promise<boolean>;
  releaseInventory(productId: string, quantity: number, orderId?: string): Promise<boolean>;
  processInventorySale(productId: string, quantity: number, orderId: string): Promise<boolean>;
}

export class DbStorage implements IStorage {
  constructor() {
    console.log("Database storage initialized");
  }

  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const result = await db.insert(orders).values(insertOrder).returning();
    return result[0];
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const result = await db.select().from(orders).where(eq(orders.id, id));
    return result[0];
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
    const result = await db.select().from(orders).where(eq(orders.orderNumber, orderNumber));
    return result[0];
  }

  async updateOrderStatus(id: string, status: string): Promise<boolean> {
    const result = await db.update(orders)
      .set({ status, updatedAt: sql`now()` })
      .where(eq(orders.id, id))
      .returning({ id: orders.id });
    return result.length > 0;
  }

  async updateOrderPaymentIntent(id: string, paymentIntentId: string): Promise<boolean> {
    const result = await db.update(orders)
      .set({ stripePaymentIntentId: paymentIntentId, updatedAt: sql`now()` })
      .where(eq(orders.id, id))
      .returning({ id: orders.id });
    return result.length > 0;
  }

  async createContactInquiry(insertInquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const result = await db.insert(contactInquiries).values(insertInquiry).returning();
    return result[0];
  }

  async getContactInquiries(): Promise<ContactInquiry[]> {
    return await db.select().from(contactInquiries);
  }

  async updateContactInquiryStatus(id: string, status: string): Promise<void> {
    await db.update(contactInquiries)
      .set({ status })
      .where(eq(contactInquiries.id, id));
  }

  // Product management methods
  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values(insertProduct).returning();
    return result[0];
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id));
    return result[0];
  }

  async getProductBySku(sku: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.sku, sku));
    return result[0];
  }

  async getAllProducts(): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.status, 'active'));
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<boolean> {
    const result = await db.update(products)
      .set({ ...updates, updatedAt: sql`now()` })
      .where(eq(products.id, id))
      .returning({ id: products.id });
    return result.length > 0;
  }

  async updateProductStock(id: string, stockQuantity: number, reservedQuantity?: number): Promise<boolean> {
    const updates: any = { stockQuantity, updatedAt: sql`now()` };
    if (reservedQuantity !== undefined) {
      updates.reservedQuantity = reservedQuantity;
    }

    const result = await db.update(products)
      .set(updates)
      .where(eq(products.id, id))
      .returning({ id: products.id });
    return result.length > 0;
  }

  async checkProductAvailability(id: string, requestedQuantity: number): Promise<{ available: boolean; availableQuantity: number }> {
    const product = await this.getProduct(id);
    if (!product) {
      return { available: false, availableQuantity: 0 };
    }

    const availableQuantity = product.stockQuantity - product.reservedQuantity;
    return {
      available: availableQuantity >= requestedQuantity,
      availableQuantity: Math.max(0, availableQuantity)
    };
  }

  // Inventory management methods
  async createInventoryMovement(insertMovement: InsertInventoryMovement): Promise<InventoryMovement> {
    const result = await db.insert(inventoryMovements).values(insertMovement).returning();
    return result[0];
  }

  async getProductInventoryHistory(productId: string): Promise<InventoryMovement[]> {
    return await db.select()
      .from(inventoryMovements)
      .where(eq(inventoryMovements.productId, productId))
      .orderBy(sql`${inventoryMovements.createdAt} DESC`);
  }

  async reserveInventory(productId: string, quantity: number, orderId?: string): Promise<boolean> {
    const product = await this.getProduct(productId);
    if (!product) return false;

    const availableQuantity = product.stockQuantity - product.reservedQuantity;
    if (availableQuantity < quantity) return false;

    // Update reserved quantity
    const newReservedQuantity = product.reservedQuantity + quantity;
    const updated = await this.updateProductStock(productId, product.stockQuantity, newReservedQuantity);

    if (updated) {
      // Record inventory movement
      await this.createInventoryMovement({
        productId,
        movementType: 'sale',
        quantity: -quantity,
        reason: 'Reserved for order',
        orderId,
        stockAfter: product.stockQuantity,
        reservedAfter: newReservedQuantity,
        createdBy: 'system'
      });
    }

    return updated;
  }

  async releaseInventory(productId: string, quantity: number, orderId?: string): Promise<boolean> {
    const product = await this.getProduct(productId);
    if (!product || product.reservedQuantity < quantity) return false;

    // Release reserved quantity
    const newReservedQuantity = product.reservedQuantity - quantity;
    const updated = await this.updateProductStock(productId, product.stockQuantity, newReservedQuantity);

    if (updated) {
      // Record inventory movement
      await this.createInventoryMovement({
        productId,
        movementType: 'adjustment',
        quantity: 0, // No stock change, just reservation release
        reason: 'Released reservation',
        orderId,
        stockAfter: product.stockQuantity,
        reservedAfter: newReservedQuantity,
        createdBy: 'system'
      });
    }

    return updated;
  }

  async processInventorySale(productId: string, quantity: number, orderId: string): Promise<boolean> {
    const product = await this.getProduct(productId);
    if (!product || product.reservedQuantity < quantity) return false;

    // Process the sale: reduce both stock and reserved quantities
    const newStockQuantity = product.stockQuantity - quantity;
    const newReservedQuantity = product.reservedQuantity - quantity;

    const updated = await this.updateProductStock(productId, newStockQuantity, newReservedQuantity);

    if (updated) {
      // Record inventory movement
      await this.createInventoryMovement({
        productId,
        movementType: 'sale',
        quantity: -quantity,
        reason: 'Sale processed',
        orderId,
        stockAfter: newStockQuantity,
        reservedAfter: newReservedQuantity,
        createdBy: 'system'
      });
    }

    return updated;
  }
}

export const storage = new DbStorage();