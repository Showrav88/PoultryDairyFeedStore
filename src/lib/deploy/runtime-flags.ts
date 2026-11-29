import { existsSync, statSync, unlinkSync } from "fs";
import { join } from "path";
import { isDeployRunning } from "./stale";

const DEPLOY_IN_PROGRESS = ".deploy-in-progress";
/** If flag file is older than this while app is healthy, remove it (stuck deploy UI). */
export const STUCK_DEPLOY_FLAG_MS = 20 * 60 * 1000;

export function getDeployInProgressPath(appDir = process.cwd()): string {
  return join(appDir, DEPLOY_IN_PROGRESS);
}

export function isDeployInProgressFileStale(appDir = process.cwd()): boolean {
  const path = getDeployInProgressPath(appDir);
  if (!existsSync(path)) return false;
  try {
    const mtime = statSync(path).mtimeMs;
    return Date.now() - mtime > STUCK_DEPLOY_FLAG_MS;
  } catch {
    return true;
  }
}

/**
 * When the app is up and no deploy is running, remove a stuck deploy-in-progress flag
 * so nginx does not show the maintenance page on brief 502s.
 */
export function clearStuckDeployInProgressFlag(
  deployStatus: Record<string, string> | null | undefined,
  appDir = process.cwd()
): boolean {
  if (isDeployRunning(deployStatus)) return false;
  const path = getDeployInProgressPath(appDir);
  if (!existsSync(path)) return false;
  if (!isDeployInProgressFileStale(appDir)) return false;
  try {
    unlinkSync(path);
    return true;
  } catch {
    return false;
  }
}

/** App is healthy — always clear deploy-in-progress (nginx maintenance gate). */
export function clearDeployInProgressWhenHealthy(
  appDir = process.cwd()
): boolean {
  const path = getDeployInProgressPath(appDir);
  if (!existsSync(path)) return false;
  try {
    unlinkSync(path);
    return true;
  } catch {
    return false;
  }
}