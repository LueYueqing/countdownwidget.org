import { Pool, type QueryResultRow } from "pg"

const globalForPool = globalThis as unknown as { pgPool?: Pool }

function pool() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set")
  if (!globalForPool.pgPool) {
    globalForPool.pgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 3,
    })
  }
  return globalForPool.pgPool
}

export async function query<T extends QueryResultRow>(text: string, params: unknown[] = []) {
  const result = await pool().query<T>(text, params)
  return result.rows
}
