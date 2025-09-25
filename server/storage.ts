import { 
  type User, 
  type InsertUser,
  type Order,
  type InsertOrder,
  type ContactInquiry,
  type InsertContactInquiry,
  users,
  orders,
  contactInquiries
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
}

export const storage = new DbStorage();