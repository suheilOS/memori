import { Hono } from "hono";
import { drizzle } from "drizzle-orm/d1";
import { desc } from "drizzle-orm";
import { entries } from "./schema";

type Bindings = {
  MEMORI_DB: D1Database;
};

// We use basePath so all routes automatically start with /api
const app = new Hono<{ Bindings: Bindings }>().basePath("/api");

app.get("/entries", async (c) => {
  // Initialize drizzle ORM with D1 Binding
  const db = drizzle(c.env.MEMORI_DB);
  // Use Drizzle's type safe syntax to fetch data
  const results = await db
    .select()
    .from(entries)
    .orderBy(desc(entries.createdAt));
  return c.json(results);
});

export default app;
