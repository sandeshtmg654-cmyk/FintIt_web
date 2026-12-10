// Usage: WARDEN_EMAIL=warden@hostel.com WARDEN_PASSWORD=Warden@123 npm run seed:warden
require("dotenv").config();
const bcrypt = require("bcryptjs");
const db = require("../config/db");

async function seed() {
  const email = process.env.WARDEN_EMAIL || "warden@findit.local";
  const password = process.env.WARDEN_PASSWORD || "Warden@12345";
  const hash = await bcrypt.hash(password, 10);

  await db.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'warden')
     ON CONFLICT (email) DO NOTHING`,
    ["Hostel Warden", email, hash]
  );
  console.log(`Warden account ready: ${email}`);
  await db.pool.end();
}

seed().catch((err) => {
  console.error("Seeding failed:", err.message);
  process.exit(1);
});
