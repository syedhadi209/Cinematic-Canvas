import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Project Inquiry Schema
export const inquiries = pgTable("inquiries", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  projectType: text("project_type").notNull(),
  budget: text("budget"),
  timeline: text("timeline"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  name: z.string().min(2, "Name must be at least 2 characters"),
  message: z.string().min(10, "Please tell us more about your project"),
});

export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type Inquiry = typeof inquiries.$inferSelect;

// Project type for featured work
export interface Project {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  videoPreview?: string;
  year: string;
  client: string;
  description: string;
}

// Case Study type
export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: string;
  heroImage: string;
  concept: string;
  storyboard: string;
  execution: string;
  behindTheScenes: string[];
  outcomes: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

// Service type
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// Award type
export interface Award {
  id: string;
  name: string;
  year: string;
  category: string;
}

// Client logo type
export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}

// Testimonial type
export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  image?: string;
}

// Users table (kept from original)
export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
