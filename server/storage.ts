import { products, messages, type Product, type InsertProduct, type InsertMessage } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  createMessage(message: InsertMessage): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products);
  }

  async createMessage(message: InsertMessage): Promise<void> {
    await db.insert(messages).values(message);
  }
}

export const storage = new DatabaseStorage();
