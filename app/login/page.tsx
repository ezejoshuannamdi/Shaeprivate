"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth/client";

export default function Login() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");

    try {
      const result = await authClient.signIn.email({ email, password });
      if (result.error) {
        setError(result.error.message || "Email or password is incorrect. Please try again.");
        return;
      }
      router.replace("/subscribe");
      router.refresh();
    } catch {
      setError("Login could not be completed. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return <main>
    <nav className="nav">
      <a className="logo" href="/">SOPHIA<span>FANPAGE</span></a>
      <div><a href="/subscribe">Membership</a><a href="/signup">Sign up</a></div>
    </nav>
    <section className="auth-wrap">
      <div className="auth-card">
        <div className="eyebrow">WELCOME BACK</div>
        <h1>Log in</h1>
        <p>Access your SophiaFanpage member account.</p>
        <form onSubmit={handleSubmit}>
          <label className="field">Email address
            <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label className="field">Password
            <input type="password" name="password" placeholder="Your password" autoComplete="current-password" required />
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="primary" type="submit" disabled={busy}>
            {busy ? "Logging in…" : "Log in"}
          </button>
        </form>
        <p className="auth-foot">New here? <a href="/signup">Create an account</a></p>
        <p className="auth-foot"><a href="/">Back to home</a></p>
      </div>
    </section>
  </main>;
}
