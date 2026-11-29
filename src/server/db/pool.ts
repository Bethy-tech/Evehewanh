import { Pool } from "pg";

let poolInstance: Pool | null = null;

export function isPostgresConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export function getPostgresPool(): Pool | null {
  if (!isPostgresConfigured()) return null;
  if (!poolInstance) {
    poolInstance = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
    });
  }
  return poolInstance;
}
