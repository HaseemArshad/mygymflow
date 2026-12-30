/** Pure safety checks shared by future backup and recovery commands. */
export const APPLICATION_TABLES = ["public.profiles"] as const;
const WEEK = 7 * 24 * 60 * 60 * 1000;

/** Distinguish projects that use the same pooler hostname. */
export function hostedBackupTarget(
  host: string,
  user: string,
  database: string,
): string {
  return `${host.toLowerCase()}|${user}|${database}`;
}

/** Validate only the non-secret metadata from a TLS-verified psql session. */
export function verifyHostedConnection(
  result: string,
  connectionInfo: string,
  configuredUser: string,
  database: string,
): void {
  const fields = result.trim().split("|");
  if (
    fields.length !== 4 ||
    fields[0] !== configuredUser.split(".")[0] ||
    fields[1] !== database ||
    Math.floor(Number(fields[2]) / 10000) !== 17 ||
    fields[3] !== "on" ||
    !connectionInfo.includes("SSL connection")
  )
    throw new Error("Unexpected backup connection properties");
}

export function verifyInventory(actual: readonly string[]): void {
  const expected = [...APPLICATION_TABLES].sort();
  const observed = [...actual].sort();
  if (
    new Set(observed).size !== observed.length ||
    JSON.stringify(expected) !== JSON.stringify(observed)
  ) {
    throw new Error(
      "Application table inventory differs from the approved scope",
    );
  }
}

export interface RecoveryPoint {
  id: string;
  snapshot: string;
  verified: boolean;
  migration: boolean;
}

/** Count only authenticated points when deciding whether a local run is due. */
export function backupDue(
  points: readonly RecoveryPoint[],
  now: Date,
): boolean {
  const current = now.getTime();
  if (!Number.isFinite(current)) throw new Error("Invalid current time");
  const timestamps = points
    .filter((point) => point.verified)
    .map((point) => Date.parse(point.snapshot));
  if (timestamps.some((time) => !Number.isFinite(time) || time > current)) {
    throw new Error("Invalid or future recovery point");
  }
  return !timestamps.length || current - Math.max(...timestamps) >= WEEK;
}

/** Check Docker's published address before any disposable database mutation. */
export function requireLoopback(bindings: readonly string[]): void {
  if (
    !bindings.length ||
    bindings.some((host) => host !== "127.0.0.1" && host !== "::1")
  ) {
    throw new Error("Rehearsal ports must bind to loopback only");
  }
}

/** Produce candidates only after a fresh, authenticated inventory. */
export function retentionCandidates(
  points: readonly RecoveryPoint[],
  now: Date,
  inventoryVerified: boolean,
): string[] {
  if (!inventoryVerified) throw new Error("Backup inventory is not verified");
  backupDue(points, now);
  const ids = points.map((point) => point.id);
  if (new Set(ids).size !== ids.length || ids.some((id) => !id)) {
    throw new Error("Invalid recovery point identifiers");
  }
  // UTC calendar weeks start on Monday. Duplicates cannot displace a week.
  const weeks = new Map<number, RecoveryPoint[]>();
  for (const point of points) {
    if (!point.verified || point.migration) continue;
    const time = Date.parse(point.snapshot);
    const day = Math.floor(time / 86_400_000);
    const monday = day - ((((day + 3) % 7) + 7) % 7);
    const bucket = weeks.get(monday) ?? [];
    bucket.push(point);
    weeks.set(monday, bucket);
  }
  const ordered = [...weeks.keys()].sort((a, b) => b - a);
  if (ordered.length < 9) return [];
  return ordered
    .slice(8)
    .flatMap((week) => weeks.get(week)!.map((point) => point.id));
}
