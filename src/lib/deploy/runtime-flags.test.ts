import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import {
  clearStuckDeployInProgressFlag,
  clearDeployInProgressWhenHealthy,
  isDeployInProgressFileStale,
} from "./runtime-flags";

vi.mock("fs", () => ({
  existsSync: vi.fn(),
  statSync: vi.fn(),
  unlinkSync: vi.fn(),
}));

import { existsSync, statSync, unlinkSync } from "fs";

describe("runtime-flags", () => {
  beforeEach(() => {
    vi.mocked(existsSync).mockReset();
    vi.mocked(statSync).mockReset();
    vi.mocked(unlinkSync).mockReset();
  });

  it("detects stale deploy flag by mtime", () => {
    vi.mocked(existsSync).mockReturnValue(true);
    vi.mocked(statSync).mockReturnValue({
      mtimeMs: Date.now() - 25 * 60 * 1000,
    } as ReturnType<typeof statSync>);
    expect(isDeployInProgressFileStale("/app")).toBe(true);
  });

  it("clears stuck flag when deploy not running", () => {
    vi.mocked(existsSync).mockReturnValue(true);
    vi.mocked(statSync).mockReturnValue({
      mtimeMs: Date.now() - 25 * 60 * 1000,
    } as ReturnType<typeof statSync>);
    expect(clearStuckDeployInProgressFlag(null, "/app")).toBe(true);
    expect(unlinkSync).toHaveBeenCalled();
  });

  it("clearDeployInProgressWhenHealthy removes file", () => {
    vi.mocked(existsSync).mockReturnValue(true);
    expect(clearDeployInProgressWhenHealthy("/app")).toBe(true);
    expect(unlinkSync).toHaveBeenCalled();
  });
});