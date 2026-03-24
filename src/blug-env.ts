import { cleanEnv, str, url } from 'envalid';

export function getBlugEnv() {
  return cleanEnv(process.env, {
    BLUG_API_KEY: str(),
    BLUG_API_BASE_URL: url({ default: 'https://api.blug.io' }),
  });
}
