
const { Pool } = require("pg");
require("dotenv").config();

const connectionString = process.env.DATABASE_URL;
const isLocalDatabase =
    !connectionString ||
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");

const poolConfig = connectionString
    ? {
          connectionString,
          ssl:
              process.env.DB_SSL === "false" || isLocalDatabase
                  ? false
                  : { rejectUnauthorized: false },
      }
    : {
          user: process.env.DB_USER,
          host: process.env.DB_HOST,
          database: process.env.DB_NAME,
          password: process.env.DB_PASSWORD,
          port: process.env.DB_PORT,
      };

const pool = new Pool(poolConfig);

pool.on("connect", () => {
    console.log("PostgreSQL client connected");
});

pool.on("error", (err) => {
    console.error("Unexpected PostgreSQL error:", err?.message || err);
});

module.exports = pool;
