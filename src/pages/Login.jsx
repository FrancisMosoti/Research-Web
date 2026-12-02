import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { demoAdminSessionKey } from "../utils/demoAbstracts";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email"));
    sessionStorage.setItem(demoAdminSessionKey, email);
    navigate("/admin/dashboard");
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
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-800 underline"
              >
                {showPassword ? "Hide" : "Show"}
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
            className="mt-6 w-full rounded-lg bg-brand-orange px-6 py-3.5 text-lg font-semibold text-white transition hover:bg-orange-600"
          >
            Log in
          </button>

        </form>
        <p className="mt-4 max-w-md text-center text-xs text-slate-500">
          Demo sign-in only: any valid email and password will open the
          dashboard. This is not secure authentication.
        </p>
      </section>
    </main>
  );
}
