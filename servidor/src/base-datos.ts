import pg from "pg";

if (process.env.DATABASE_URL === undefined) {
  throw new Error("Falta la variable DATABASE_URL.");
}

export const db = new pg.Pool({ connectionString: process.env.DATABASE_URL });
