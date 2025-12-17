import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/stats", async (_req, res) => {
    const stats = await storage.getGatewayStats();
    res.json({
      totalApis: stats.totalApis,
      activeEndpoints: stats.activeEndpoints,
      requestsPerMinute: stats.requestsPerMinute,
      systemStatus: stats.systemStatus,
    });
  });

  app.get("/api/activity", async (_req, res) => {
    const activities = await storage.getActivityLog();
    res.json(activities.map((a) => ({
      time: a.time,
      action: a.action,
      type: a.type,
    })));
  });

  return httpServer;
}
