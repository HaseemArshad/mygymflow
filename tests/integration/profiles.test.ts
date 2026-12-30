import { createClient } from "@supabase/supabase-js";
import { test } from "vitest";
import { loadSettings } from "./profile-settings";

function check(ok: unknown, operation: string): asserts ok {
  if (!ok) throw new Error("Unexpected result for " + operation);
}

test("dedicated synthetic profiles enforce ownership", async () => {
  const settings = loadSettings();
  const url = settings.NEXT_PUBLIC_SUPABASE_URL;
  const client = () =>
    createClient(url, settings.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
  const guest = client();
  const a = client();
  const b = client();
  async function login(db: typeof a, email: string, password: string) {
    const { data, error } = await db.auth.signInWithPassword({
      email,
      password,
    });
    check(
      !error && data.user?.email_confirmed_at && !data.user.is_anonymous,
      "synthetic login",
    );
    return data.user.id;
  }
  type Result = {
    error: { code: string } | null;
    data: unknown;
    status: number;
  };
  function report(label: string, r: Result) {
    console.info(
      label,
      r.status,
      r.error?.code ?? "OK",
      Array.isArray(r.data) ? r.data.length : "-",
    );
  }
  function denied(label: string, r: Result, filtered = false) {
    report(label, r);
    check(
      r.error?.code === "42501" ||
        (filtered && !r.error && Array.isArray(r.data) && r.data.length === 0),
      label,
    );
  }
  async function read(db: typeof a, id: string) {
    const r = await db
      .from("profiles")
      .select("id,display_name,created_at,updated_at")
      .eq("id", id)
      .maybeSingle();
    check(!r.error, "owner read");
    return r.data;
  }
  try {
    const aid = await login(
      a,
      settings.MYGYMFLOW_TEST_USER_A_EMAIL,
      settings.MYGYMFLOW_TEST_USER_A_PASSWORD,
    );
    const bid = await login(
      b,
      settings.MYGYMFLOW_TEST_USER_B_EMAIL,
      settings.MYGYMFLOW_TEST_USER_B_PASSWORD,
    );
    check(aid !== bid, "distinct owners");
    const owners = [
      { db: a, id: aid, name: "MGF synthetic A" },
      { db: b, id: bid, name: "MGF synthetic B" },
    ];
    const existing = await Promise.all(owners.map((o) => read(o.db, o.id)));
    for (const [i, row] of existing.entries()) {
      check(!row || row.display_name === owners[i].name, "fixture preflight");
    }
    const table = (db: typeof a) => db.from("profiles");
    denied("guest insert", await table(guest).insert({ id: aid }));
    for (const [i, owner] of owners.entries()) {
      const other = owners[1 - i];
      denied(
        owner.name + " foreign insert",
        await table(owner.db).insert({ id: other.id }),
      );
    }
    for (const [i, { db, id, name }] of owners.entries()) {
      if (!existing[i]) {
        const r = await table(db).insert({ display_name: name });
        report(name + " insert", r);
        check(!r.error, "insert");
      } else console.info(name + " creation skipped, fixture present");
      const original = await read(db, id);
      check(original?.display_name === name && original.id === id, "own read");
      const duplicate = await table(db).insert({ id });
      report(name + " duplicate", duplicate);
      check(duplicate.error?.code === "23505", "duplicate");
      for (const display_name of ["", "  ", "X".repeat(81), "A\nB"]) {
        const invalid = await table(db).update({ display_name }).eq("id", id);
        report(name + " constraint", invalid);
        check(invalid.error?.code === "23514", "invalid name");
      }
      for (const display_name of [null, name]) {
        const r = await table(db)
          .update({ display_name })
          .eq("id", id)
          .select("id");
        report(name + " update", r);
        const row = await read(db, id);
        check(
          !r.error &&
            r.data.length === 1 &&
            row?.display_name === display_name &&
            row.created_at === original.created_at &&
            Date.parse(row.updated_at) > Date.parse(original.updated_at),
          "owner update",
        );
      }
    }
    for (const [i, { db, id, name }] of owners.entries()) {
      const other = owners[1 - i];
      const before = await read(db, id);
      const foreign = await read(other.db, other.id);
      const unchanged = async () => {
        check(
          JSON.stringify(await read(db, id)) === JSON.stringify(before) &&
            JSON.stringify(await read(other.db, other.id)) ===
              JSON.stringify(foreign),
          "both owners unchanged",
        );
      };
      denied(
        name + " foreign read",
        await table(db).select("id").eq("id", other.id),
        true,
      );
      denied(
        name + " foreign update",
        await table(db)
          .update({ display_name: name })
          .eq("id", other.id)
          .select("id"),
        true,
      );
      await unchanged();
      denied(
        name + " reassign",
        await table(db).update({ id: other.id }).eq("id", id),
      );
      denied(
        name + " timestamp",
        await table(db)
          .update({ updated_at: "2000-01-01T00:00:00Z" })
          .eq("id", id),
      );
      denied(
        name + " insert timestamp",
        await table(db).insert({ id, created_at: "2000-01-01T00:00:00Z" }),
      );
      await unchanged();
      for (const target of [id, other.id]) {
        denied(
          name + (target === id ? " own delete" : " foreign delete"),
          await table(db).delete().eq("id", target).select("id"),
          true,
        );
        await unchanged();
      }
      denied("guest read", await table(guest).select("id").eq("id", id), true);
      denied(
        "guest update",
        await table(guest).update({ display_name: null }).eq("id", id),
      );
      denied("guest delete", await table(guest).delete().eq("id", id));
      await unchanged();
    }
  } finally {
    for (const db of [a, b]) await db.auth.signOut({ scope: "local" });
  }
});
