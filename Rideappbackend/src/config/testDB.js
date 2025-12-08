// src/testDB.js
const pool = require("./db");

(async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("Database connected! Time:", res.rows[0].now);
    process.exit(0);
  } catch (err) {
    console.error("DB connection error:", err.message);
    process.exit(1);
  }
})();
