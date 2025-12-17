import {
  type User,
  type InsertUser,
  type GatewayStats,
  type InsertGatewayStats,
  type ActivityLog,
  type InsertActivityLog,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getGatewayStats(): Promise<GatewayStats>;
  updateGatewayStats(stats: InsertGatewayStats): Promise<GatewayStats>;
  getActivityLog(): Promise<ActivityLog[]>;
  createActivityLog(activity: InsertActivityLog): Promise<ActivityLog>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private stats: GatewayStats;
  private activities: Map<string, ActivityLog>;

  constructor() {
    this.users = new Map();
    this.stats = {
      id: randomUUID(),
      totalApis: 24,
      activeEndpoints: 156,
      requestsPerMinute: 1247,
      systemStatus: "Operational",
    };
    this.activities = new Map();

    const mockActivities: InsertActivityLog[] = [
      { time: "2 min ago", action: "API endpoint /users/profile updated", type: "update" },
      { time: "15 min ago", action: "New API 'Payment Gateway' created", type: "create" },
      { time: "1 hour ago", action: "Rate limit policy applied to /api/v2/*", type: "policy" },
      { time: "3 hours ago", action: "Authentication method updated for Auth API", type: "security" },
    ];

    mockActivities.forEach((activity) => {
      const id = randomUUID();
      this.activities.set(id, { ...activity, id });
    });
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

  async getGatewayStats(): Promise<GatewayStats> {
    return this.stats;
  }

  async updateGatewayStats(statsUpdate: InsertGatewayStats): Promise<GatewayStats> {
    this.stats = { ...this.stats, ...statsUpdate };
    return this.stats;
  }

  async getActivityLog(): Promise<ActivityLog[]> {
    return Array.from(this.activities.values());
  }

  async createActivityLog(activity: InsertActivityLog): Promise<ActivityLog> {
    const id = randomUUID();
    const newActivity: ActivityLog = { ...activity, id };
    this.activities.set(id, newActivity);
    return newActivity;
  }
}

export const storage = new MemStorage();
