import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  FaDownload,
  FaEdit,
  FaFileAlt,
  FaPlus,
  FaSignOutAlt,
  FaTachometerAlt,
  FaTrash,
} from "react-icons/fa";
import {
  deleteDemoAbstract,
  downloadDemoAbstract,
  getDemoAbstracts,
  updateDemoAbstract,
} from "../utils/demoAbstracts";
import {
  authTokenStorageKey,
  authUserEmailStorageKey,
  authUserNameStorageKey,
  clearAuthSession,
} from "../utils/authSession";
import { abstractApi, useLogoutMutation } from "../services/abstractApi";

const editableFields = [
  ["title", "Abstract title"],
  ["author", "Lead author"],
  ["email", "Author email"],
  ["phone", "Author phone"],
  ["institution", "Institution"],
  ["city", "City"],
  ["country", "Country"],
];

const categories = [
  "Curriculum Development",
  "Innovation and Digital Transformation",
  "Evidence-Based Research and Quality Assurance",
  "Inclusive TVET and Entrepreneurship",
  "Cross-Cutting Themes",
  "Research",
  "Education",
  "Innovation",
  "Health Systems",
  "Other",
];

function getErrorMessage(error) {
  return error instanceof Error ? error.message : "An unexpected error occurred.";
}

function getApiErrorMessage(error) {
  const { data, status } = error || {};

  if (typeof data === "string") return data;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.detail === "string") return data.detail;
  if (status === "FETCH_ERROR") return "Could not connect to the logout API.";

  return `Logout request failed (${status || "unknown error"}).`;
}

export default function AdminDashboard() {
  const [authToken] = useState(() =>
    sessionStorage.getItem(authTokenStorageKey),
  );
  const [adminEmail] = useState(() =>
    sessionStorage.getItem(authUserEmailStorageKey),
  );
  const [adminName] = useState(() =>
    sessionStorage.getItem(authUserNameStorageKey),
  );
  const [initialData] = useState(() => {
    if (!authToken) return { abstracts: [], error: "" };

    try {
      return { abstracts: getDemoAbstracts(), error: "" };
    } catch (loadError) {
      return { abstracts: [], error: getErrorMessage(loadError) };
    }
  });
  const [abstracts, setAbstracts] = useState(initialData.abstracts);
  const [error, setError] = useState(initialData.error);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState("");
  const [editForm, setEditForm] = useState({});
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  if (!authToken) {
    return <Navigate to="/login" replace />;
  }

  async function handleLogout() {
    let logoutError = "";

    try {
      await logout(authToken).unwrap();
    } catch (error) {
      logoutError = `Your local session was cleared, but server logout failed: ${getApiErrorMessage(error)}`;
    }

    clearAuthSession();
    dispatch(abstractApi.util.resetApiState());
    navigate("/login", {
      replace: true,
      state: logoutError ? { logoutError } : null,
    });
  }

  function startEditing(abstract) {
    setEditingId(abstract.id);
    setEditForm({ ...abstract });
    setError("");
  }

  function updateEditField(event) {
    setEditForm({
      ...editForm,
      [event.target.name]: event.target.value,
    });
  }

  function handleEditSubmit(event) {
    event.preventDefault();
    const { id, ...changes } = editForm;

    try {
      setAbstracts(updateDemoAbstract(id, changes));
      setEditingId("");
      setError("");
    } catch (saveError) {
      setError(getErrorMessage(saveError));
    }
  }

  function handleDelete(abstract) {
    if (!window.confirm(`Delete "${abstract.title}" from the demo dashboard?`)) {
      return;
    }

    try {
      setAbstracts(deleteDemoAbstract(abstract.id));
      setError("");
    } catch (deleteError) {
      setError(getErrorMessage(deleteError));
    }
  }

  function handleDownload(abstract) {
    try {
      downloadDemoAbstract(abstract);
      setError("");
    } catch (downloadError) {
      setError(getErrorMessage(downloadError));
    }
  }

  const normalizedSearch = search.trim().toLowerCase();
  const filteredAbstracts = abstracts.filter((abstract) =>
    [
      abstract.title,
      abstract.author,
      abstract.institution,
      abstract.category,
    ]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch),
  );
  const pendingCount = abstracts.filter(
    (abstract) => abstract.status === "Pending review",
  ).length;
  const attachmentCount = abstracts.filter(
    (abstract) => abstract.fileName,
  ).length;

  return (
    <main className="min-h-screen bg-brand-light">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-brand-blue px-5 py-7 text-white lg:flex">
          <Link to="/" className="flex justify-center">
            <img
              src="/images/tvetcdacc.png"
              alt="TVET CDACC home"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <p className="mt-8 border-t border-white/15 pt-6 text-xs font-bold uppercase tracking-[0.18em] text-blue-200">
            Admin workspace
          </p>
          <nav aria-label="Admin navigation" className="mt-4 space-y-2">
            <a
              href="#dashboard-overview"
              className="flex items-center gap-3 rounded-lg bg-white/10 px-4 py-3 font-semibold text-white"
            >
              <FaTachometerAlt />
              Dashboard
            </a>
            <a
              href="#submissions"
              className="flex items-center gap-3 rounded-lg px-4 py-3 font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
            >
              <FaFileAlt />
              Abstract submissions
            </a>
            <Link
              to="/abstracts"
              className="flex items-center gap-3 rounded-lg px-4 py-3 font-semibold text-blue-100 transition hover:bg-white/10 hover:text-white"
            >
              <FaPlus />
              Add submission
            </Link>
          </nav>

          <p className="mt-auto border-t border-white/15 pt-5 text-xs text-blue-200">
            Demo admin workspace
          </p>
        </aside>

        <div className="min-w-0 flex-1">
          <nav
            aria-label="Admin navigation"
            className="flex gap-2 overflow-x-auto bg-brand-blue px-4 py-3 text-sm font-semibold text-white lg:hidden"
          >
            <a
              href="#dashboard-overview"
              className="whitespace-nowrap rounded-lg bg-white/10 px-3 py-2"
            >
              Dashboard
            </a>
            <a
              href="#submissions"
              className="whitespace-nowrap rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Abstract submissions
            </a>
            <Link
              to="/abstracts"
              className="whitespace-nowrap rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Add submission
            </Link>
          </nav>

          <section
            id="dashboard-overview"
            className="border-b border-slate-200 bg-white px-6 py-6"
          >
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-brand-orange">
                  TVET CDACC
                </p>
                <h1 className="mt-1 text-2xl font-bold text-brand-blue md:text-3xl">
                  Abstract Dashboard
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  Signed in as {adminName || adminEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 font-semibold text-brand-blue transition hover:bg-brand-light"
              >
                <FaSignOutAlt />
                {isLoggingOut ? "Logging out..." : "Log out"}
              </button>
            </div>
          </section>

          <section id="submissions" className="px-6 py-8">
            <div className="mx-auto max-w-7xl">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-3xl text-sm leading-6 text-slate-600">
                  Demo mode: records and changes are stored in this browser.
                  Downloaded documents are generated from the record details;
                  uploaded files are not retained until a backend is connected.
                </p>
                <Link
                  to="/abstracts"
                  className="rounded-lg bg-brand-orange px-4 py-2 font-bold text-white transition hover:bg-orange-600"
                >
                  Add submission
                </Link>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  {error}
                </p>
              )}

              <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="text-sm text-slate-500">Total abstracts</p>
                  <p className="mt-1 text-3xl font-bold text-brand-blue">
                    {abstracts.length}
                  </p>
                </div>
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="text-sm text-slate-500">Pending review</p>
                  <p className="mt-1 text-3xl font-bold text-brand-blue">
                    {pendingCount}
                  </p>
                </div>
                <div className="rounded-xl bg-white p-5 shadow-sm">
                  <p className="text-sm text-slate-500">With attachments</p>
                  <p className="mt-1 text-3xl font-bold text-brand-blue">
                    {attachmentCount}
                  </p>
                </div>
              </div>

              <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-brand-blue">
                  Submitted abstracts
                </h2>
                <label className="sr-only" htmlFor="abstract-search">
                  Search abstracts
                </label>
                <input
                  id="abstract-search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search title, author or institution"
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2.5 outline-none focus:border-brand-secondary sm:max-w-sm"
                />
              </div>

              <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
                <table className="w-full min-w-[900px] text-left text-sm">
                  <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Abstract</th>
                      <th className="px-5 py-4">Lead author</th>
                      <th className="px-5 py-4">Affiliation</th>
                      <th className="px-5 py-4">Submitted</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Document</th>
                      <th className="px-5 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredAbstracts.map((abstract) => (
                      <tr key={abstract.id} className="align-top">
                        <td className="max-w-xs px-5 py-4">
                          <p className="font-semibold text-brand-blue">
                            {abstract.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {abstract.category}
                          </p>
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-medium text-slate-700">
                            {abstract.author}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {abstract.email}
                          </p>
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          <p>{abstract.institution}</p>
                          <p className="mt-1 text-xs text-slate-500">
                            {[abstract.city, abstract.country]
                              .filter(Boolean)
                              .join(", ")}
                          </p>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                          {new Date(abstract.submittedAt).toLocaleDateString()}
                        </td>
                        <td className="px-5 py-4">
                          <span className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-brand-orange">
                            {abstract.status}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          {abstract.fileName ? (
                            <button
                              type="button"
                              onClick={() => handleDownload(abstract)}
                              className="inline-flex items-center gap-2 font-semibold text-brand-blue hover:text-brand-orange"
                            >
                              <FaDownload />
                              Download
                            </button>
                          ) : (
                            <span className="text-slate-400">No file</span>
                          )}
                          {abstract.fileName && (
                            <p className="mt-1 max-w-36 truncate text-xs text-slate-500">
                              {abstract.fileName}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => startEditing(abstract)}
                              aria-label={`Edit ${abstract.title}`}
                              className="inline-flex items-center gap-1 font-semibold text-brand-blue hover:text-brand-orange"
                            >
                              <FaEdit /> Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(abstract)}
                              aria-label={`Delete ${abstract.title}`}
                              className="inline-flex items-center gap-1 font-semibold text-red-600 hover:text-red-800"
                            >
                              <FaTrash /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredAbstracts.length === 0 && (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-5 py-12 text-center text-slate-500"
                        >
                          No abstracts match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>

      {editingId && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <form
            onSubmit={handleEditSubmit}
            aria-labelledby="edit-abstract-heading"
            className="my-8 w-full max-w-3xl rounded-2xl bg-white p-6 shadow-xl md:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="edit-abstract-heading"
                  className="text-2xl font-bold text-brand-blue"
                >
                  Edit abstract
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Changes are saved in this browser's demo data.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditingId("")}
                aria-label="Close edit form"
                className="rounded-lg px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {editableFields.map(([name, label]) => (
                <label
                  key={name}
                  className={
                    name === "title" ? "sm:col-span-2" : "flex flex-col gap-2"
                  }
                >
                  <span className="text-sm font-semibold text-slate-700">
                    {label}
                  </span>
                  <input
                    required
                    name={name}
                    value={editForm[name] || ""}
                    onChange={updateEditField}
                    type={name === "email" ? "email" : "text"}
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary"
                  />
                </label>
              ))}

              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  Category
                </span>
                <select
                  name="category"
                  value={editForm.category || ""}
                  onChange={updateEditField}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-secondary"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  Review status
                </span>
                <select
                  name="status"
                  value={editForm.status || "Pending review"}
                  onChange={updateEditField}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-secondary"
                >
                  <option>Pending review</option>
                  <option>Under review</option>
                  <option>Accepted</option>
                  <option>Declined</option>
                </select>
              </label>

              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="text-sm font-semibold text-slate-700">
                  Abstract summary
                </span>
                <textarea
                  required
                  rows={5}
                  name="summary"
                  value={editForm.summary || ""}
                  onChange={updateEditField}
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingId("")}
                className="rounded-lg border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-brand-orange px-5 py-3 font-bold text-white hover:bg-orange-600"
              >
                Save changes
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
