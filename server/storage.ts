import { 
  type User, 
  type InsertUser,
  type Order,
  type InsertOrder,
  type ContactInquiry,
  type InsertContactInquiry,
  orders,
  contactInquiries
} from "@shared/schema";
import { randomUUID } from "crypto";
// Database imports - will be used when switching from in-memory to persistent storage
// import { neon } from "@neondatabase/serverless";
// import { drizzle } from "drizzle-orm/neon-http";
// import { eq } from "drizzle-orm";

// const sql = neon(process.env.DATABASE_URL!);
// const db = drizzle(sql);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Order management
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrderByNumber(orderNumber: string): Promise<Order | undefined>;
  updateOrderStatus(id: string, status: string): Promise<void>;
  updateOrderPaymentIntent(id: string, paymentIntentId: string): Promise<void>;
  
  // Contact inquiries
  createContactInquiry(inquiry: InsertContactInquiry): Promise<ContactInquiry>;
  getContactInquiries(): Promise<ContactInquiry[]>;
  updateContactInquiryStatus(id: string, status: string): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private ordersMap: Map<string, Order>;
  private contactInquiriesMap: Map<string, ContactInquiry>;

  constructor() {
    this.users = new Map();
    this.ordersMap = new Map();
    this.contactInquiriesMap = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const now = new Date();
    const order: Order = {
      ...insertOrder,
      id,
      createdAt: now,
      updatedAt: now,
    } as Order;
    this.ordersMap.set(id, order);
    return order;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.ordersMap.get(id);
  }

  async getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
    return Array.from(this.ordersMap.values()).find(
      (order) => order.orderNumber === orderNumber,
    );
  }

  async updateOrderStatus(id: string, status: string): Promise<void> {
    const order = this.ordersMap.get(id);
    if (order) {
      order.status = status;
      order.updatedAt = new Date();
      this.ordersMap.set(id, order);
    }
  }

  async updateOrderPaymentIntent(id: string, paymentIntentId: string): Promise<void> {
    const order = this.ordersMap.get(id);
    if (order) {
      order.stripePaymentIntentId = paymentIntentId;
      order.updatedAt = new Date();
      this.ordersMap.set(id, order);
    }
  }

  async createContactInquiry(insertInquiry: InsertContactInquiry): Promise<ContactInquiry> {
    const id = randomUUID();
    const now = new Date();
    const inquiry: ContactInquiry = {
      ...insertInquiry,
      id,
      status: "new",
      createdAt: now,
      company: insertInquiry.company || null,
      phone: insertInquiry.phone || null,
    } as ContactInquiry;
    this.contactInquiriesMap.set(id, inquiry);
    return inquiry;
  }

  async getContactInquiries(): Promise<ContactInquiry[]> {
    return Array.from(this.contactInquiriesMap.values());
  }

  async updateContactInquiryStatus(id: string, status: string): Promise<void> {
    const inquiry = this.contactInquiriesMap.get(id);
    if (inquiry) {
      inquiry.status = status;
      this.contactInquiriesMap.set(id, inquiry);
    }
  }
}

export const storage = new MemStorage();
