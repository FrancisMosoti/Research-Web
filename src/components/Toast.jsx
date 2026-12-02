import { useEffect } from "react";
import {
  FaCheckCircle,
  FaExclamationCircle,
  FaExclamationTriangle,
  FaTimes,
} from "react-icons/fa";

const toastStyles = {
  success: {
    icon: FaCheckCircle,
    className: "border-green-200 bg-green-50 text-green-900",
    role: "status",
  },
  warning: {
    icon: FaExclamationTriangle,
    className: "border-amber-200 bg-amber-50 text-amber-900",
    role: "status",
  },
  error: {
    icon: FaExclamationCircle,
    className: "border-red-200 bg-red-50 text-red-900",
    role: "alert",
  },
};

export default function Toast({ type, message, onClose }) {
  const { icon: Icon, className, role } = toastStyles[type];

  useEffect(() => {
    const timeoutId = window.setTimeout(onClose, 5000);
    return () => window.clearTimeout(timeoutId);
  }, [message, onClose]);

  return (
    <div
      role={role}
      className={`fixed right-4 top-4 z-[70] flex w-[calc(100%-2rem)] max-w-md items-start gap-3 rounded-xl border p-4 shadow-lg sm:right-6 sm:top-6 ${className}`}
    >
      <Icon className="mt-0.5 shrink-0" aria-hidden="true" />
      <p className="flex-1 text-sm leading-6">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="shrink-0 rounded p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100"
      >
        <FaTimes aria-hidden="true" />
      </button>
    </div>
  );
}
