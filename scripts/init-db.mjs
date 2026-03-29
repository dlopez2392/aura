import Database from "better-sqlite3";
import { readFileSync } from "fs";
import { join } from "path";

const dbPath = join(process.cwd(), "prisma", "aura2.db");
const sqlPath = join(process.cwd(), "prisma", "migrations", "20260327002633_init", "migration.sql");

console.log("DB path:", dbPath);
const db = new Database(dbPath);

const sql = readFileSync(sqlPath, "utf-8");
const cleanSql = sql.replace(/^--.*$/gm, "").trim();
db.exec(cleanSql);
console.log("Schema applied successfully.");

db.exec(`
  CREATE TABLE IF NOT EXISTS "_prisma_migrations" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "checksum" TEXT NOT NULL,
    "finished_at" DATETIME,
    "migration_name" TEXT NOT NULL,
    "logs" TEXT,
    "rolled_back_at" DATETIME,
    "started_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "applied_steps_count" INTEGER NOT NULL DEFAULT 0
  );
`);

const tables = db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all();
console.log("Tables:", tables.map(t => t.name).join(", "));

db.close();
console.log("Database initialized at:", dbPath);
