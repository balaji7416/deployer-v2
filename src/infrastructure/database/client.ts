import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const pool = new Pool({
  host: "localhost",
  port: 5434,
  user: "deployer",
  password: "deployer@v2",
  database: "deployer",
});

export const db = drizzle(pool);
