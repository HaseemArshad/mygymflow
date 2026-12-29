"use client";
import { useActionState } from "react";
import { logout } from "@/server/auth/actions";
export function LogoutButton() {
  const [error, action, pending] = useActionState(logout, "");
  return (
    <form action={action}>
      {error && (
        <p className="mb-3 text-destructive" role="alert">
          {error}
        </p>
      )}
      <button className="action" disabled={pending}>
        {pending ? "Signing out…" : "Sign out"}
      </button>
    </form>
  );
}
