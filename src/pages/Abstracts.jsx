import { useCallback, useEffect, useRef, useState } from "react";
import { FaCheckCircle, FaFileAlt, FaUpload } from "react-icons/fa";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";
import Toast from "../components/Toast";
import { useSubmitAbstractMutation } from "../services/abstractApi";

function getSubmissionErrorMessage(error) {
  const { data, status } = error || {};

  if (typeof data === "string") {
    return data;
  }

  if (data && typeof data === "object") {
    if (typeof data.message === "string") return data.message;
    if (typeof data.detail === "string") return data.detail;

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
    ? "Could not connect to the submission API."
    : `Submission failed (${status || "unknown error"}).`;
}

const emptyForm = {
  title: "",
  author: "",
  email: "",
  phone: "",
  institution: "",
  city: "",
  country: "",
  coAuthors: "",
  category: "",
  summary: "",
};

export default function Abstracts() {
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [toast, setToast] = useState(null);
  const formElementRef = useRef(null);
  const [
    submitAbstract,
    { isLoading, isError, error, isSuccess, data, reset },
  ] = useSubmitAbstractMutation();
  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!isSuccess) return;

    setForm(emptyForm);
    setFile(null);
    formElementRef.current?.reset();

    const warnings = Array.isArray(data?.warnings)
      ? data.warnings.join(" ")
      : typeof data?.warning === "string"
        ? data.warning
        : "";
    const responseMessage =
      typeof data?.message === "string" ? data.message : "";
    setToast(
      warnings
        ? { type: "warning", message: warnings }
        : {
            type: "success",
            message: responseMessage || "Your abstract was submitted successfully.",
          },
    );
  }, [data, isSuccess]);

  useEffect(() => {
    if (!isError) return;
    setToast({ type: "error", message: getSubmissionErrorMessage(error) });
  }, [error, isError]);

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
    reset();
  }

  function handleSubmit(event) {
    event.preventDefault();
    setToast(null);

    const formData = new FormData();
    formData.append("abstract_name", form.title);
    formData.append("author_name", form.author);
    formData.append("author_email", form.email);
    formData.append("author_phone", form.phone);
    formData.append("author_country", form.country);
    formData.append("abstract_summary", form.summary);
    formData.append("institution", form.institution);
    formData.append("city", form.city);
    formData.append("category", form.category);
    if (file) formData.append("document", file, file.name);

    submitAbstract(formData);
  }

  return (
    <main>
      <PageHero
        eyebrow="Research and knowledge sharing"
        title="Abstract Submission"
        description="Share your research, experiences and innovations with the TVET CDACC community."
      />

      <section className="bg-brand-light px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Share your work"
              title="Submit Your Abstract"
              description="Use this form layout to collect information from prospective presenters."
            />

            <div className="rounded-2xl bg-brand-blue p-7 text-white">
              <FaFileAlt size={35} className="text-orange-300" />

              <h3 className="mt-5 text-xl font-bold">Before You Submit</h3>

              <ul className="mt-4 space-y-3 text-sm leading-6 text-blue-100">
                <li>• Prepare your abstract using the official guidelines.</li>
                <li>• Confirm author and institution details.</li>
                <li>• Check the submission deadline.</li>
                <li>• Ensure your document meets the required format.</li>
              </ul>
            </div>
          </div>

          <form
            ref={formElementRef}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-9"
          >
            <h2 className="text-2xl font-bold text-brand-blue">
              Abstract Details
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Fields marked with * are required.
            </p>

            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Abstract Title *
                </label>
                <input
                  required
                  name="title"
                  value={form.title}
                  onChange={updateField}
                  placeholder="Enter your abstract title"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Lead Author *
                </label>
                <input
                  required
                  name="author"
                  value={form.author}
                  onChange={updateField}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Author Email *
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Author Phone *
                </label>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={updateField}
                  placeholder="Phone number"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Author's Institution *
                </label>
                <input
                  required
                  name="institution"
                  value={form.institution}
                  onChange={updateField}
                  placeholder="Institution or organisation"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  City *
                </label>
                <input
                  required
                  name="city"
                  value={form.city}
                  onChange={updateField}
                  placeholder="City"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Country *
                </label>
                <input
                  required
                  name="country"
                  value={form.country}
                  onChange={updateField}
                  placeholder="Country"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Abstract Category *
                </label>
                <select
                  required
                  name="category"
                  value={form.category}
                  onChange={updateField}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-secondary"
                >
                  <option value="">Select a category</option>
                  <option value="Research">Research</option>
                  <option value="Education">
                    Health Professions Education
                  </option>
                  <option value="Innovation">Innovation</option>
                  <option value="Health Systems">Health Systems</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Abstract Summary *
                </label>
                <textarea
                  required
                  rows={6}
                  name="summary"
                  value={form.summary}
                  onChange={updateField}
                  placeholder="Enter your abstract summary..."
                  className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/20"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Upload Abstract Document
                </label>

                <label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-300 px-5 py-8 text-center transition hover:border-brand-orange">
                  <FaUpload size={30} className="text-brand-orange" />

                  <span className="mt-3 font-semibold text-brand-blue">
                    Choose a document
                  </span>

                  <span className="mt-1 text-sm text-slate-500">
                    PDF or Word document, subject to the official requirements
                  </span>

                  <input
                    type="file"
                    name="document"
                    accept=".pdf,.doc,.docx"
                    className="sr-only"
                    onChange={(event) => {
                      setFile(event.target.files?.[0] || null);
                      reset();
                    }}
                  />
                </label>

                {file && (
                  <p className="mt-3 text-sm text-brand-secondary">
                    Selected file: {file.name}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-orange px-6 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              {isLoading ? "Submitting..." : "Submit Abstract"}
              {!isLoading && <FaCheckCircle size={18} />}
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
    </main>
  );
}
