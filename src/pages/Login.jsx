import { useCallback, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Toast from "../components/Toast";
import { useLoginMutation } from "../services/abstractApi";
import {
  authTokenStorageKey,
  authUserEmailStorageKey,
  authUserNameStorageKey,
  clearAuthSession,
} from "../utils/authSession";

function getLoginErrorMessage(error) {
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
    ? "Could not connect to the login API."
    : `Login failed (${status || "unknown error"}).`;
}

export default function Login() {
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState(() =>
    location.state?.logoutError
      ? { type: "error", message: location.state.logoutError }
      : null,
  );
  const [login, { isLoading }] = useLoginMutation();
  const navigate = useNavigate();
  const dismissToast = useCallback(() => setToast(null), []);

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setToast(null);

    try {
      const result = await login({
        email: String(formData.get("email")),
        password: String(formData.get("password")),
      }).unwrap();

      if (
        typeof result?.token !== "string" ||
        !result.token ||
        !result.user ||
        typeof result.user !== "object"
      ) {
        setToast({
          type: "error",
          message: "The login API returned an invalid response.",
        });
        return;
      }

      sessionStorage.setItem(authTokenStorageKey, result.token);
      sessionStorage.setItem(
        authUserEmailStorageKey,
        result.user.email || "",
      );
      sessionStorage.setItem(authUserNameStorageKey, result.user.name || "");
      navigate("/admin/dashboard");
    } catch (loginError) {
      clearAuthSession();
      setToast({
        type: "error",
        message: getLoginErrorMessage(loginError),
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

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-lg bg-brand-blue p-6 text-white shadow-lg sm:p-8"
        >
          <h1 className="text-2xl font-semibold">Hi, Welcome Back!</h1>
          <p className="mt-1 text-base">Log in to your account</p>

          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="sr-only">
                Email Address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter Email"
                required
                className="w-full rounded-md bg-white px-4 py-3.5 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-brand-orange"
              />
            </div>

            <div className="relative">
              <label htmlFor="login-password" className="sr-only">
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter Password"
                required
                className="w-full rounded-md bg-white px-4 py-3.5 pr-16 text-base text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-brand-orange"
              />
              <button
                type="button"
                onClick={() => setShowPassword((isVisible) => !isVisible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-slate-800"
              >
                {showPassword ? <FaEyeSlash aria-hidden="true" /> : <FaEye aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div className="mt-4 text-right">
            <Link
              to="/forgot-password"
              className="text-sm text-white hover:text-orange-200"
            >
              Forgot Password?
            </Link>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-6 w-full rounded-lg bg-brand-orange px-6 py-3.5 text-lg font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isLoading ? "Signing in..." : "Log in"}
          </button>
        </form>
      </section>
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={dismissToast}
        />
      )}
    </main>
  );
}
