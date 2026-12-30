"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";

type AuthPageProps = { mode: "login" | "signup" };

export default function AuthPage({ mode }: AuthPageProps) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    if (isSignup && form.get("password") !== form.get("password_confirmation")) {
      setNotice("The passwords do not match. Please check them and try again.");
      return;
    }

    setNotice("");
    setSubmitting(true);
    try {
      const response = await fetch(`/api/auth/${isSignup ? "register" : "login"}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          password: form.get("password"),
          password_confirmation: form.get("password_confirmation"),
          terms: form.get("terms") === "on",
          remember: form.get("remember") === "on",
        }),
      });
      const payload = await response.json().catch(() => ({})) as { message?: string; errors?: Record<string, string[]> };
      if (!response.ok) {
        const firstValidationError = Object.values(payload.errors ?? {}).flat()[0];
        setNotice(firstValidationError ?? payload.message ?? "We could not complete your request. Please try again.");
        return;
      }
      formElement.reset();
      router.replace("/");
      router.refresh();
    } catch {
      setNotice("We could not reach the account service. Please try again shortly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="auth-page">
        <section className="auth-card" aria-labelledby="auth-title">
          <a className="auth-back-link" href="/">← Back to Aevrino</a>
          <p className="auth-eyebrow">YOUR VEHICLE JOURNEY STARTS HERE</p>
          <h1 id="auth-title">{isSignup ? "Create your account" : "Welcome back"}</h1>
          <p className="auth-description">{isSignup ? "Save vehicles, share reviews, and make your next move with confidence." : "Sign in to access your saved vehicles and reviews."}</p>
          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignup ? (
              <label>Full name<input name="name" type="text" autoComplete="name" placeholder="Your full name" required /></label>
            ) : null}
            <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            <label>Password
              <span className="auth-password-field"><input name="password" type={showPassword ? "text" : "password"} autoComplete={isSignup ? "new-password" : "current-password"} placeholder="At least 8 characters" minLength={8} required /><button type="button" onClick={() => setShowPassword((shown) => !shown)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button></span>
            </label>
            {isSignup ? <label>Confirm password<input name="password_confirmation" type="password" autoComplete="new-password" placeholder="Enter your password again" minLength={8} required /></label> : null}
            {!isSignup ? <div className="auth-form-options"><label className="auth-checkbox"><input type="checkbox" name="remember" />Remember me</label><span className="auth-muted-link">Forgot password?</span></div> : <label className="auth-checkbox auth-terms"><input type="checkbox" name="terms" required /><span>I agree to the Terms of Service and <a className="underline" href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</span></label>}
            <button className="auth-submit" type="submit" disabled={submitting}>{submitting ? "Please wait…" : isSignup ? "Create account" : "Log in"}<span aria-hidden="true">→</span></button>
            {notice ? <p className="auth-notice" role="status">{notice}</p> : null}
          </form>
          <p className="auth-switch">{isSignup ? "Already have an account?" : "New to Aevrino?"} <a href={isSignup ? "/login" : "/signup"}>{isSignup ? "Log in" : "Create an account"}</a></p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
