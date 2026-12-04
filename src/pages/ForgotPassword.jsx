import { useState } from "react";
import { Link } from "react-router-dom";
import { useForgotPasswordMutation } from "../services/abstractApi";

export default function ForgotPassword() {
  const [feedback, setFeedback] = useState(null);
  const [requestPasswordReset, { isLoading }] = useForgotPasswordMutation();

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setFeedback(null);

    try {
      const result = await requestPasswordReset({
        email: String(formData.get("email")),
      }).unwrap();

      setFeedback({
        type: "success",
        message:
          typeof result?.message === "string"
            ? result.message
            : "If an account exists for that email, reset instructions will be sent.",
      });
    } catch (error) {
      const { data, status } = error || {};
      const message =
        typeof data === "string"
          ? data
          : typeof data?.message === "string"
            ? data.message
            : typeof data?.error === "string"
              ? data.error
              : status === "FETCH_ERROR"
                ? "Could not connect to the password reset API."
                : `Password reset request failed (${status || "unknown error"}).`;

      setFeedback({ type: "error", message });
    }
  }

  return (
    <main>
      <section className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-8">
        <div className="mb-5 flex justify-center">
          <img
            src="/images/tvetcdacc.png"
            alt="TVET CDACC logo"
            className="h-12 shrink-0 object-contain"
          />
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-lg bg-brand-blue p-6 text-white shadow-lg sm:p-8"
        >
          <h1 className="text-2xl font-semibold">Forgot Password?</h1>
          <p className="mt-1 text-base">
            Enter your email address to reset your password.
          </p>

          <div className="mt-6">
            <label htmlFor="reset-email" className="sr-only">
              Email Address
            </label>
            <input
              id="reset-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Enter Email"
              required
              className="w-full rounded-md bg-white px-4 py-3.5 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-brand-orange"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-6 w-full rounded-lg bg-brand-orange px-6 py-3.5 text-lg font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? "Sending..." : "Send Reset Instructions"}
          </button>

          {feedback && (
            <p
              role={feedback.type === "error" ? "alert" : "status"}
              className="mt-4 rounded-lg bg-white p-3 text-sm leading-5 text-brand-blue"
            >
              {feedback.message}
            </p>
          )}

          <Link
            to="/login"
            className="mt-4 block text-center text-sm text-white hover:text-orange-200"
          >
            Back to Login
          </Link>
        </form>
      </section>
    </main>
  );
}
