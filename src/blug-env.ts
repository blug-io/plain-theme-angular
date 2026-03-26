import { config } from 'dotenv';
import { cleanEnv, str, url } from 'envalid';

// Use override: true because the Angular/Vite dev server may pre-load
// .env values into process.env before dotenv runs, potentially with stale data.
config({ override: true });

export function getBlugEnv() {
  return cleanEnv(process.env, {
    BLUG_API_KEY: str(),
    BLUG_API_BASE_URL: url({ default: 'https://api.blug.io' }),
  });
}
