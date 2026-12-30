import { describe, expect, it } from "vitest";
import {
  backupDue,
  hostedBackupTarget,
  requireLoopback,
  retentionCandidates,
  verifyHostedConnection,
  verifyInventory,
} from "../../scripts/backup/policy";

describe("backup safety policy", () => {
  it("rejects an unexpected hosted session or missing TLS", () => {
    const check = (row: string, ssl: string) =>
      verifyHostedConnection(
        row,
        ssl,
        "mygymflow_backup.projectref",
        "postgres",
      );
    expect(() =>
      check("mygymflow_backup|postgres|170012|on", "SSL connection (TLS)"),
    ).not.toThrow();
    for (const row of [
      "postgres|postgres|170012|on",
      "mygymflow_backup|wrong|170012|on",
      "mygymflow_backup|postgres|180000|on",
      "mygymflow_backup|postgres|170012|off",
    ]) {
      expect(() => check(row, "SSL connection (TLS)")).toThrow();
    }
    expect(() =>
      check("mygymflow_backup|postgres|170012|on", "unencrypted"),
    ).toThrow();
  });
  it("keeps projects on the same pooler in distinct inventories", () => {
    const first = hostedBackupTarget(
      "POOLER.example",
      "backup.project_a",
      "postgres",
    );
    expect(first).toBe(
      hostedBackupTarget("pooler.example", "backup.project_a", "postgres"),
    );
    expect(first).not.toBe(
      hostedBackupTarget("pooler.example", "backup.project_b", "postgres"),
    );
    expect(first).not.toBe(
      hostedBackupTarget("pooler.example", "backup.project_a", "other"),
    );
  });
  it("rejects missing, new or duplicate application tables", () => {
    expect(() => verifyInventory(["public.profiles"])).not.toThrow();
    for (const tables of [
      [],
      ["public.profiles", "public.workouts"],
      ["public.profiles", "public.profiles"],
    ]) {
      expect(() => verifyInventory(tables)).toThrow();
    }
  });

  it("requires a verified point younger than seven days", () => {
    const now = new Date("2026-12-30T00:00:00Z");
    expect(backupDue([], now)).toBe(true);
    expect(
      backupDue(
        [
          {
            id: "a",
            snapshot: "2026-12-29T00:00:00Z",
            verified: false,
            migration: false,
          },
        ],
        now,
      ),
    ).toBe(true);
    expect(
      backupDue(
        [
          {
            id: "a",
            snapshot: "2026-12-29T00:00:00Z",
            verified: true,
            migration: false,
          },
        ],
        now,
      ),
    ).toBe(false);
    expect(
      backupDue(
        [
          {
            id: "a",
            snapshot: "2026-12-23T00:00:00Z",
            verified: true,
            migration: false,
          },
        ],
        now,
      ),
    ).toBe(true);
    expect(() =>
      backupDue(
        [
          {
            id: "a",
            snapshot: "2027-01-01T00:00:00Z",
            verified: true,
            migration: false,
          },
        ],
        now,
      ),
    ).toThrow();
  });

  it("rejects wildcard, empty and mixed Docker bindings", () => {
    expect(() => requireLoopback(["127.0.0.1", "::1"])).not.toThrow();
    for (const hosts of [[], ["0.0.0.0"], ["127.0.0.1", "::"]]) {
      expect(() => requireLoopback(hosts)).toThrow();
    }
  });

  it("preserves eight distinct weeks and migration points", () => {
    const now = new Date("2026-12-30T00:00:00Z");
    const points = Array.from({ length: 9 }, (_, index) => ({
      id: String(index),
      snapshot: new Date(now.getTime() - index * 7 * 86400000).toISOString(),
      verified: true,
      migration: false,
    }));
    points.push({ ...points[8], id: "pre-migration", migration: true });
    expect(retentionCandidates(points, now, true)).toEqual(["8"]);
    expect(() => retentionCandidates(points, now, false)).toThrow();
    expect(retentionCandidates(points.slice(0, 8), now, true)).toEqual([]);
  });
});
