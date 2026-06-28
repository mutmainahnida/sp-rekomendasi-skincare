import { drizzle } from "drizzle-orm/mysql2"
import mysql from "mysql2/promise"
import * as schema from "./schema"

export async function createDb(url: string) {
  const connection = await mysql.createConnection(url)
  return drizzle(connection, { schema, mode: "default" })
}
