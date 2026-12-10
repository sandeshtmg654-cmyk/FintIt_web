require("dotenv").config();
const fs = require("fs");
const path = require("path");
const db = require("../config/db");

async function init() {
  const sql = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  await db.query(sql);
  console.log("Database tables are ready.");
  await db.pool.end();
}

init().catch((err) => {
  console.error("Database init failed:", err.message);
  process.exit(1);
});
