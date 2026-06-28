// Drizzle MySQL schema for the unified KB (Improvement 6b). Makes the KB
// queryable/editable in phpMyAdmin while the engines (Improvements 1-5)
// keep using their typed in-memory exports — this table set is a mirror,
// not a replacement, of those exports (see seed.ts).
//
// No `ingredients` table: the plan's own research-gap acknowledgment says
// no active-ingredient data exists in any of the 5 source journals, and no
// engine reads ingredient data. An empty, unconsumed table would be
// speculative schema, not a KB.

import { boolean, int, json, mysqlTable, varchar } from "drizzle-orm/mysql-core"

export const characteristics = mysqlTable("characteristics", {
  code: varchar("code", { length: 8 }).primaryKey(),
  label: varchar("label", { length: 255 }).notNull(),
  source: json("source").notNull(),
})

export const skinTypeRules = mysqlTable("skin_type_rules", {
  id: int("id").primaryKey().autoincrement(),
  type: varchar("type", { length: 32 }).notNull(),
  chars: json("chars").notNull(),
})

export const symptoms = mysqlTable("symptoms", {
  code: varchar("code", { length: 8 }).primaryKey(),
  isRedFlag: boolean("is_red_flag").notNull().default(false),
})

export const diseases = mysqlTable("diseases", {
  code: varchar("code", { length: 8 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  symptoms: json("symptoms").notNull(),
})

export const products = mysqlTable("products", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  category: varchar("category", { length: 32 }).notNull(),
  tags: json("tags").notNull(),
  criteria: json("criteria").notNull(),
})
