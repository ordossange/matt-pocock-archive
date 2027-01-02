import type { DevCookout } from "./dev-cookout.ts";
import { SCREEN_COOKOUT_ENV } from "./screen-cookout-env.ts";
import { startDevCookout } from "./dev-cookout.ts";

export async function startScreenCookout(): Promise<DevCookout> {
  const server = await startDevCookout({ env: SCREEN_COOKOUT_ENV });
  return server;
}
