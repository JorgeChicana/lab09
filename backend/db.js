/* eslint-env node */

import pkg from "pg";
import dotenv from "dotenv";

dotenv.config(); // Esto solo carga variables cuando ejecutas localmente.
// En Render NO se usa tu .env
// Cuando haces deploy en Render, las variables se configuran en el panel.

const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false /* siempre hay que activar SSL en pg. */
  }
});

export default pool;