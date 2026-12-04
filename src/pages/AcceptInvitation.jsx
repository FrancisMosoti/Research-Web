import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { useAcceptInvitationMutation } from "../services/abstractApi";

function getAcceptInvitationErrorMessage(error) {
  const { data, status } = error || {};

  if (typeof data === "string") return data;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.error === "string") return data.error;

  if (data && typeof data === "object") {
    return Object.entries(data)
      .map(([field, messages]) => {
        const detail = Array.isArray(messages)
          ? messages.join(", ")
          : String(messages);
        return `${field}: ${detail}`;
      })
      .join(" ");
  }

  return status === "FETCH_ERROR"
    ? "Could not connect to the invitation API."
    : `Invitation acceptance failed (${status || "unknown error"}).`;
}

export default function AcceptInvitation() {
  const { token } = useParams();
  const [acceptInvitation, { isLoading }] = useAcceptInvitationMutation();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmationVisible, setConfirmationVisible] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password"));
    const passwordConfirmation = String(
      formData.get("password_confirmation"),
    );

    if (password !== passwordConfirmation) {
      setFeedback({
        type: "error",
        message: "The passwords do not match.",
      });
      return;
    }

    setFeedback(null);

    try {
      const result = await acceptInvitation({
        token,
        password,
        password_confirmation: passwordConfirmation,
      }).unwrap();

      setFeedback({
        type: "success",
        message:
          typeof result?.message === "string"
            ? result.message
            : "Your invitation has been accepted. You can now log in.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: getAcceptInvitationErrorMessage(error),
      });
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

        <div className="w-full max-w-md rounded-lg bg-brand-blue p-6 text-white shadow-lg sm:p-8">
          <h1 className="text-2xl font-semibold">Accept Invitation</h1>
          <p className="mt-1 text-base">Choose a password for your account.</p>

          {feedback?.type === "success" ? (
            <>
              <p
                role="status"
                className="mt-6 rounded-lg bg-white p-3 text-sm leading-5 text-brand-blue"
              >
                {feedback.message}
              </p>
              <Link
                to="/login"
                className="mt-6 block rounded-lg bg-brand-orange px-6 py-3.5 text-center text-lg font-semibold text-white transition hover:bg-orange-600"
              >
                Go to Login
              </Link>
            </>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="relative">
                <label htmlFor="invite-password" className="sr-only">
                  Password
                </label>
                <input
                  id="invite-password"
                  name="password"
                  type={passwordVisible ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create Password"
                  required
                  className="w-full rounded-md bg-white px-4 py-3.5 pr-14 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-brand-orange"
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible((visible) => !visible)}
                  aria-label={passwordVisible ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-slate-800"
                >
                  {passwordVisible ? (
                    <FaEyeSlash aria-hidden="true" />
                  ) : (
                    <FaEye aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="relative">
                <label htmlFor="invite-password-confirmation" className="sr-only">
                  Confirm password
                </label>
                <input
                  id="invite-password-confirmation"
                  name="password_confirmation"
                  type={confirmationVisible ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Confirm Password"
                  required
                  className="w-full rounded-md bg-white px-4 py-3.5 pr-14 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-brand-orange"
                />
                <button
                  type="button"
                  onClick={() =>
                    setConfirmationVisible((visible) => !visible)
                  }
                  aria-label={
                    confirmationVisible
                      ? "Hide password confirmation"
                      : "Show password confirmation"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-slate-800"
                >
                  {confirmationVisible ? (
                    <FaEyeSlash aria-hidden="true" />
                  ) : (
                    <FaEye aria-hidden="true" />
                  )}
                </button>
              </div>

              {feedback?.type === "error" && (
                <p
                  role="alert"
                  className="rounded-lg bg-white p-3 text-sm leading-5 text-red-700"
                >
                  {feedback.message}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoading || !token}
                className="w-full rounded-lg bg-brand-orange px-6 py-3.5 text-lg font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? "Accepting invitation..." : "Set Password"}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
