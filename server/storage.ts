import {
  users,
  favorites,
  datasets,
  type User,
  type UpsertUser,
  type Favorite,
  type InsertFavorite,
  type Dataset,
  type InsertDataset,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Favorites operations
  getFavoritesByUserId(userId: string): Promise<Favorite[]>;
  getFavoriteByUserAndDate(userId: string, apodDate: string): Promise<Favorite | undefined>;
  createFavorite(favorite: InsertFavorite): Promise<Favorite>;
  deleteFavorite(id: number, userId: string): Promise<void>;
  
  // Datasets operations
  getAllDatasets(): Promise<Dataset[]>;
  getDataset(id: number): Promise<Dataset | undefined>;
  createDataset(dataset: InsertDataset): Promise<Dataset>;
  updateDataset(id: number, dataset: InsertDataset): Promise<Dataset>;
  deleteDataset(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Favorites operations
  async getFavoritesByUserId(userId: string): Promise<Favorite[]> {
    return await db
      .select()
      .from(favorites)
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.createdAt));
  }

  async getFavoriteByUserAndDate(userId: string, apodDate: string): Promise<Favorite | undefined> {
    const [favorite] = await db
      .select()
      .from(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.apodDate, apodDate)));
    return favorite;
  }

  async createFavorite(favorite: InsertFavorite): Promise<Favorite> {
    const [newFavorite] = await db
      .insert(favorites)
      .values(favorite)
      .returning();
    return newFavorite;
  }

  async deleteFavorite(id: number, userId: string): Promise<void> {
    await db
      .delete(favorites)
      .where(and(eq(favorites.id, id), eq(favorites.userId, userId)));
  }

  // Datasets operations
  async getAllDatasets(): Promise<Dataset[]> {
    return await db
      .select()
      .from(datasets)
      .orderBy(desc(datasets.createdAt));
  }

  async getDataset(id: number): Promise<Dataset | undefined> {
    const [dataset] = await db.select().from(datasets).where(eq(datasets.id, id));
    return dataset;
  }

  async createDataset(dataset: InsertDataset): Promise<Dataset> {
    const [newDataset] = await db
      .insert(datasets)
      .values(dataset)
      .returning();
    return newDataset;
  }

  async updateDataset(id: number, dataset: InsertDataset): Promise<Dataset> {
    const [updatedDataset] = await db
      .update(datasets)
      .set({ ...dataset, updatedAt: new Date() })
      .where(eq(datasets.id, id))
      .returning();
    return updatedDataset;
  }

  async deleteDataset(id: number): Promise<void> {
    await db.delete(datasets).where(eq(datasets.id, id));
  }
}

export const storage = new DatabaseStorage();
