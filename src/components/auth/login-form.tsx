"use client";
import { useActionState, useState } from "react";
import { login } from "@/server/auth/actions";
export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <form action={action} noValidate className="mt-7 space-y-5">
      <h2 className="text-xl font-semibold">Welcome back</h2>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">
          Email
        </label>
        <input
          required
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoCapitalize="none"
          spellCheck={false}
          autoComplete="username"
          inputMode="email"
          aria-invalid={!!state.email}
          aria-describedby="email-error"
        />
        <p
          id="email-error"
          role="alert"
          className="mt-1 text-sm text-destructive"
        >
          {state.email}
        </p>
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium">
          Password
        </label>
        <div className="relative">
          <input
            required
            className="pr-20"
            type={visible ? "text" : "password"}
            name="password"
            id="password"
            autoComplete="current-password"
            aria-invalid={!!state.password}
            aria-describedby="password-error"
          />
          <button
            type="button"
            className="absolute inset-y-1 right-2 px-2 text-sm font-semibold text-soft"
            aria-controls="password"
            aria-label={visible ? "Hide password" : "Show password"}
            onClick={() => setVisible(!visible)}
          >
            {visible ? "Hide" : "Show"}
          </button>
        </div>
        <p
          id="password-error"
          role="alert"
          className="mt-1 text-sm text-destructive"
        >
          {state.password}
        </p>
      </div>
      {state.error && (
        <p role="alert" className="text-destructive">
          {state.error}
        </p>
      )}
      <button className="action" disabled={pending} aria-live="polite">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
