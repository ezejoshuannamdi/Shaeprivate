"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "../../lib/auth/client";

export default function Signup() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);

    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");
    const confirmPassword = String(form.get("confirmPassword") || "");

    if (password.length < 8) {
      setError("Choose a password with at least 8 characters.");
      setBusy(false);
      return;
    }
    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      setBusy(false);
      return;
    }
    if (form.get("adultConfirm") !== "on") {
      setError("Please confirm that you are at least 18 years old.");
      setBusy(false);
      return;
    }

    try {
      const result = await authClient.signUp.email({ name, email, password });
      if (result.error) {
        setError(result.error.message || "We could not create your account. Check your details and try again.");
        return;
      }
      router.replace("/subscribe");
      router.refresh();
    } catch {
      setError("Sign-up could not be completed. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return <main>
    <nav className="nav">
      <a className="logo" href="/">SOPHIA<span>FANPAGE</span></a>
      <div><a href="/subscribe">Membership</a><a href="/login">Log in</a></div>
    </nav>
    <section className="auth-wrap">
      <div className="auth-card">
        <div className="eyebrow">JOIN THE COMMUNITY · 18+</div>
        <h1>Create your account</h1>
        <p>Set up your SophiaFanpage member profile.</p>
        <form onSubmit={handleSubmit}>
          <label className="field">Display name
            <input name="name" placeholder="Your name" autoComplete="name" maxLength={80} required />
          </label>
          <label className="field">Email address
            <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label className="field">Password
            <input type="password" name="password" placeholder="At least 8 characters" autoComplete="new-password" minLength={8} required />
          </label>
          <label className="field">Confirm password
            <input type="password" name="confirmPassword" placeholder="Enter your password again" autoComplete="new-password" minLength={8} required />
          </label>
          <label className="adult-confirm">
            <input type="checkbox" name="adultConfirm" required />
            <span>I confirm that I am 18 years of age or older.</span>
          </label>
          {error && <p className="auth-error" role="alert">{error}</p>}
          <button className="primary" type="submit" disabled={busy}>
            {busy ? "Creating account…" : "Create account"}
          </button>
        </form>
        <p className="form-note">Email verification is currently not required. Keep your password private. Account creation does not activate a paid membership.</p>
        <p className="auth-foot">Already a member? <a href="/login">Log in</a></p>
        <p className="auth-foot"><a href="/">Back to home</a></p>
      </div>
    </section>
  </main>;
}
