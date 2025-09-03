import { type User, type InsertUser, type ResumeAnalysis, type InsertResumeAnalysis } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getResumeAnalysis(id: string): Promise<ResumeAnalysis | undefined>;
  getResumeAnalysesByUser(userId: string): Promise<ResumeAnalysis[]>;
  createResumeAnalysis(analysis: InsertResumeAnalysis): Promise<ResumeAnalysis>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private resumeAnalyses: Map<string, ResumeAnalysis>;

  constructor() {
    this.users = new Map();
    this.resumeAnalyses = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, isPremium: false };
    this.users.set(id, user);
    return user;
  }

  async getResumeAnalysis(id: string): Promise<ResumeAnalysis | undefined> {
    return this.resumeAnalyses.get(id);
  }

  async getResumeAnalysesByUser(userId: string): Promise<ResumeAnalysis[]> {
    return Array.from(this.resumeAnalyses.values()).filter(
      (analysis) => analysis.userId === userId,
    );
  }

  async createResumeAnalysis(insertAnalysis: InsertResumeAnalysis): Promise<ResumeAnalysis> {
    const id = randomUUID();
    const analysis: ResumeAnalysis = {
      ...insertAnalysis,
      id,
      userId: insertAnalysis.userId ?? null,
      createdAt: new Date(),
    };
    this.resumeAnalyses.set(id, analysis);
    return analysis;
  }
}

export const storage = new MemStorage();
