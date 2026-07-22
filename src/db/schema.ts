/**
 * Drizzle schema for the Sundowner database (Supabase Postgres).
 * Mirrors the Phase 1 static shapes so seeding from menu.json / events.ts is
 * lossless. Orders arrive in Phase 3 — intentionally not here yet.
 */
import {
  boolean,
  date,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

/** A price variant for spirits (Tot / ¼ Btl / Bottle). */
export type PriceVariant = { label: string; priceRwf: number | null };

export const menuCategories = pgTable("menu_categories", {
  // Slug id (e.g. "specialties") — stable, matches menu.json.
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  section: text("section", { enum: ["food", "drinks"] }).notNull(),
  caption: text("caption"),
  variantLabels: text("variant_labels").array(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const menuItems = pgTable("menu_items", {
  id: text("id").primaryKey(),
  categoryId: text("category_id")
    .notNull()
    .references(() => menuCategories.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  // null = price to confirm ("ask" on the site).
  priceRwf: integer("price_rwf"),
  variants: jsonb("variants").$type<PriceVariant[]>(),
  tags: text("tags").array().notNull().default([]),
  isAvailable: boolean("is_available").notNull().default(true),
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  // datetime for one-off events; null for recurring ones.
  datetime: timestamp("datetime", { withTimezone: true }),
  // Human schedule line for recurring events.
  schedule: text("schedule"),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  isRecurring: boolean("is_recurring").notNull().default(false),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const reservations = pgTable("reservations", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  date: date("date").notNull(),
  time: text("time").notNull(),
  partySize: integer("party_size").notNull(),
  type: text("type", { enum: ["table", "event"] }).notNull().default("table"),
  notes: text("notes"),
  status: text("status", { enum: ["pending", "confirmed", "cancelled"] })
    .notNull()
    .default("pending"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const subscribers = pgTable("subscribers", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  phone: text("phone"),
  consent: boolean("consent").notNull().default(false),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const galleryImages = pgTable("gallery_images", {
  id: uuid("id").primaryKey().defaultRandom(),
  url: text("url").notNull(),
  category: text("category").notNull(),
  alt: text("alt").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type MenuCategoryRow = typeof menuCategories.$inferSelect;
export type MenuItemRow = typeof menuItems.$inferSelect;
export type EventRow = typeof events.$inferSelect;
export type ReservationRow = typeof reservations.$inferSelect;
export type SubscriberRow = typeof subscribers.$inferSelect;
export type GalleryImageRow = typeof galleryImages.$inferSelect;
