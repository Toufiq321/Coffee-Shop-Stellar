import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { db } from "./db";
import { products } from "@shared/schema";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.products.list.path, async (req, res) => {
    try {
      const productsList = await storage.getProducts();
      res.json(productsList);
    } catch (err) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      await storage.createMessage(input);
      res.status(201).json({ success: true });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Failed to submit message" });
    }
  });

  // Seed data function to be called once
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingProducts = await storage.getProducts();
  if (existingProducts.length === 0) {
    const seedProducts = [
      {
        name: "Espresso",
        description: "Strong and bold classic espresso.",
        price: 300,
        imageUrl: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400",
        category: "Hot Coffee"
      },
      {
        name: "Cappuccino",
        description: "Espresso topped with steamed milk and a deep layer of foam.",
        price: 450,
        imageUrl: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400",
        category: "Hot Coffee"
      },
      {
        name: "Latte",
        description: "Espresso with steamed milk and a light layer of foam.",
        price: 400,
        imageUrl: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&q=80&w=400",
        category: "Hot Coffee"
      },
      {
        name: "Iced Caramel Macchiato",
        description: "Chilled espresso with vanilla syrup, milk and caramel drizzle.",
        price: 550,
        imageUrl: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=400",
        category: "Iced Coffee"
      },
      {
        name: "Matcha Latte",
        description: "Premium green tea powder layered with steamed milk.",
        price: 500,
        imageUrl: "https://images.unsplash.com/photo-1536599424071-0b215c55be80?auto=format&fit=crop&q=80&w=400",
        category: "Tea"
      },
      {
        name: "Butter Croissant",
        description: "Flaky, buttery, traditional French pastry.",
        price: 350,
        imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400",
        category: "Pastries"
      }
    ];
    
    await db.insert(products).values(seedProducts);
  }
}
