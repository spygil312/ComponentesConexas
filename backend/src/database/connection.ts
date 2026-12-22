
import Database from "better-sqlite3";
import path from "node:path";
import { mkdirSync } from "node:fs";

const databaseDirectory = path.join(process.cwd(), "data");
mkdirSync(databaseDirectory, { recursive: true });

const databasePath = path.join(databaseDirectory, "mate.db");
const db = new Database(databasePath);

// Enable foreign keys
db.pragma("foreign_keys = ON");

export default db;