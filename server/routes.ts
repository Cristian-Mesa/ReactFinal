import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertFavoriteSchema, insertDatasetSchema } from "@shared/schema";

const NASA_API_KEY = process.env.NASA_API_KEY || "";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get("/api/auth/user", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // NASA APOD Routes
  app.get("/api/nasa/apod", async (req, res) => {
    try {
      const date = req.query.date as string | undefined;
      const url = date
        ? `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&date=${date}`
        : `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`;
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch from NASA API");
      }
      
      const data = await response.json();
      res.json(data);
    } catch (error) {
      console.error("Error fetching NASA APOD:", error);
      res.status(500).json({ message: "Failed to fetch NASA APOD" });
    }
  });

  app.get("/api/nasa/apod/recent", async (req, res) => {
    try {
      // Get last 6 days of APODs
      const today = new Date();
      const dates: string[] = [];
      
      for (let i = 1; i <= 6; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        dates.push(date.toISOString().split("T")[0]);
      }
      
      const startDate = dates[dates.length - 1];
      const endDate = dates[0];
      
      const url = `https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&start_date=${startDate}&end_date=${endDate}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error("Failed to fetch from NASA API");
      }
      
      const data = await response.json();
      // Reverse to show most recent first
      res.json(Array.isArray(data) ? data.reverse() : [data]);
    } catch (error) {
      console.error("Error fetching recent NASA APODs:", error);
      res.status(500).json({ message: "Failed to fetch recent NASA APODs" });
    }
  });

  // Favorites Routes
  app.get("/api/favorites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const favorites = await storage.getFavoritesByUserId(userId);
      res.json(favorites);
    } catch (error) {
      console.error("Error fetching favorites:", error);
      res.status(500).json({ message: "Failed to fetch favorites" });
    }
  });

  app.post("/api/favorites", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const parseResult = insertFavoriteSchema.safeParse({ ...req.body, userId });
      
      if (!parseResult.success) {
        return res.status(400).json({ message: "Invalid data", errors: parseResult.error.errors });
      }

      // Check if already favorited
      const existing = await storage.getFavoriteByUserAndDate(userId, parseResult.data.apodDate);
      if (existing) {
        return res.status(409).json({ message: "Already in favorites" });
      }

      const favorite = await storage.createFavorite(parseResult.data);
      res.status(201).json(favorite);
    } catch (error) {
      console.error("Error creating favorite:", error);
      res.status(500).json({ message: "Failed to add favorite" });
    }
  });

  app.delete("/api/favorites/:id", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const id = parseInt(req.params.id, 10);
      
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }

      await storage.deleteFavorite(id, userId);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting favorite:", error);
      res.status(500).json({ message: "Failed to delete favorite" });
    }
  });

  // Datasets Routes (public CRUD)
  app.get("/api/datasets", async (req, res) => {
    try {
      const datasets = await storage.getAllDatasets();
      res.json(datasets);
    } catch (error) {
      console.error("Error fetching datasets:", error);
      res.status(500).json({ message: "Failed to fetch datasets" });
    }
  });

  app.get("/api/datasets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }

      const dataset = await storage.getDataset(id);
      
      if (!dataset) {
        return res.status(404).json({ message: "Dataset not found" });
      }

      res.json(dataset);
    } catch (error) {
      console.error("Error fetching dataset:", error);
      res.status(500).json({ message: "Failed to fetch dataset" });
    }
  });

  app.post("/api/datasets", async (req, res) => {
    try {
      const parseResult = insertDatasetSchema.safeParse(req.body);
      
      if (!parseResult.success) {
        return res.status(400).json({ message: "Invalid data", errors: parseResult.error.errors });
      }

      const dataset = await storage.createDataset(parseResult.data);
      res.status(201).json(dataset);
    } catch (error) {
      console.error("Error creating dataset:", error);
      res.status(500).json({ message: "Failed to create dataset" });
    }
  });

  app.patch("/api/datasets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }

      const existing = await storage.getDataset(id);
      
      if (!existing) {
        return res.status(404).json({ message: "Dataset not found" });
      }

      const parseResult = insertDatasetSchema.safeParse(req.body);
      
      if (!parseResult.success) {
        return res.status(400).json({ message: "Invalid data", errors: parseResult.error.errors });
      }

      const dataset = await storage.updateDataset(id, parseResult.data);
      res.json(dataset);
    } catch (error) {
      console.error("Error updating dataset:", error);
      res.status(500).json({ message: "Failed to update dataset" });
    }
  });

  app.delete("/api/datasets/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id, 10);
      
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid ID" });
      }

      const existing = await storage.getDataset(id);
      
      if (!existing) {
        return res.status(404).json({ message: "Dataset not found" });
      }

      await storage.deleteDataset(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting dataset:", error);
      res.status(500).json({ message: "Failed to delete dataset" });
    }
  });

  // Seed initial datasets (only if empty)
  try {
    const existingDatasets = await storage.getAllDatasets();
    if (existingDatasets.length === 0) {
      const seedData = [
        {
          name: "Europa",
          type: "Moon",
          description: "One of Jupiter's largest moons with a subsurface ocean that may harbor life.",
          discoveryDate: "1610",
          distanceFromEarth: "628.3 million km",
          imageUrl: null,
        },
        {
          name: "Voyager 1",
          type: "Spacecraft",
          description: "NASA's most distant spacecraft, currently in interstellar space.",
          discoveryDate: "1977",
          distanceFromEarth: "24.3 billion km",
          imageUrl: null,
        },
        {
          name: "Andromeda Galaxy",
          type: "Galaxy",
          description: "The nearest major galaxy to the Milky Way, on a collision course with us.",
          discoveryDate: "964 AD",
          distanceFromEarth: "2.537 million light-years",
          imageUrl: null,
        },
        {
          name: "International Space Station",
          type: "Station",
          description: "A modular space station in low Earth orbit, continuously inhabited since 2000.",
          discoveryDate: "1998",
          distanceFromEarth: "420 km",
          imageUrl: null,
        },
        {
          name: "Halley's Comet",
          type: "Comet",
          description: "The most famous periodic comet, visible from Earth every 75-79 years.",
          discoveryDate: "240 BC",
          distanceFromEarth: "Variable",
          imageUrl: null,
        },
      ];

      for (const data of seedData) {
        await storage.createDataset(data);
      }
      console.log("Seeded initial datasets");
    }
  } catch (error) {
    console.error("Error seeding datasets:", error);
  }

  return httpServer;
}
