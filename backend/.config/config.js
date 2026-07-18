import dotenv from "dotenv";
import path from "path";

import { fileURLToPath } from "url";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });

const config = {
  MONGO_URL: process.env.MONGO_URL || process.env.MongoDBURL || null,
  PORT: process.env.PORT || 3002,
  JWT_USER_SECRET: process.env.JWT_USER_SECRET || process.env.JWT_SECRET || null,
  JWT_ADMIN_SECRET: process.env.JWT_ADMIN_SECRET || process.env.JWT_SECRET || null,
  NODE_ENV : process.env.NODE_ENV || 'development'
};

// FRONTEND_URLS can be a comma-separated list of allowed frontend origins for CORS in development.
  // Example: FRONTEND_URLS=http://localhost:4133
// Default to both common Vite ports and the deployed Vercel origin; override via FRONTEND_URLS env var
// Default to the developer's chosen port 4133 and the deployed Vercel origin; override via FRONTEND_URLS env var
config.FRONTEND_URLS = (process.env.FRONTEND_URLS || 'http://localhost:4133,https://infosys-cleanstreet.vercel.app')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean);

export default config;