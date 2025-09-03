import { sql } from "drizzle-orm";
import { pgTable, text, varchar, json, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  isPremium: boolean("is_premium").default(false),
});

export const resumeAnalyses = pgTable("resume_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id"),
  fileName: text("file_name").notNull(),
  overallScore: integer("overall_score").notNull(),
  formatScore: integer("format_score").notNull(),
  keywordScore: integer("keyword_score").notNull(),
  contentScore: integer("content_score").notNull(),
  impactScore: integer("impact_score").notNull(),
  recommendations: json("recommendations").$type<{
    high: Array<{
      title: string;
      description: string;
      type: string;
      keywords?: string[];
    }>;
    medium: Array<{
      title: string;
      description: string;
      type: string;
    }>;
  }>().notNull(),
  missingKeywords: json("missing_keywords").$type<string[]>().notNull(),
  detailedAnalysis: json("detailed_analysis").$type<{
    atsCompatibility: {
      score: number;
      issues: string[];
      strengths: string[];
    };
    keywordAnalysis: {
      found: string[];
      missing: string[];
      density: number;
      suggestions: string[];
    };
    formatChecks: {
      hasStandardSections: boolean;
      hasContactInfo: boolean;
      hasProperHeadings: boolean;
      hasBulletPoints: boolean;
      readabilityScore: number;
    };
    contentQuality: {
      wordCount: number;
      sentenceCount: number;
      readingLevel: string;
      actionVerbsCount: number;
      quantifiableAchievements: number;
    };
  }>().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
});

export const insertResumeAnalysisSchema = createInsertSchema(resumeAnalyses).omit({
  id: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertResumeAnalysis = z.infer<typeof insertResumeAnalysisSchema>;
export type ResumeAnalysis = typeof resumeAnalyses.$inferSelect;
