import { useCallback, useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import Toast from "./Toast";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [toast, setToast] = useState(null);
  const dismissToast = useCallback(() => setToast(null), []);

  function handleSubmit(event) {
    event.preventDefault();

    if (!email.trim()) {
      setToast({ type: "error", message: "Please enter your email address." });
      return;
    }

    setToast({
      type: "warning",
      message:
        "Thanks for your interest! Connect this form to your mailing-list service to complete subscriptions.",
    });
    setEmail("");
  }

  return (
    <>
      <section className="bg-brand-light px-6 py-16">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-brand-blue px-6 py-12 text-center text-white md:px-14">
          <p className="font-bold uppercase tracking-widest text-orange-300">
            Stay informed
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Get TVET CDACC Updates
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
            Receive news, event announcements and updates from TVET CDACC
            community.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email address"
              className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white px-5 py-4 text-slate-800 outline-none focus:ring-2 focus:ring-brand-orange"
            />

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Subscribe <FaPaperPlane size={17} />
            </button>
          </form>
        </div>
      </section>
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={dismissToast}
        />
      )}
    </>
  );
}
