import { useCallback, useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  FaDownload,
  FaEnvelope,
  FaEdit,
  FaEye,
  FaFileAlt,
  FaSignOutAlt,
  FaTachometerAlt,
  FaTrash,
  FaUsers,
} from "react-icons/fa";
import Toast from "../components/Toast";
import {
  authTokenStorageKey,
  authUserEmailStorageKey,
  authUserNameStorageKey,
  clearAuthSession,
} from "../utils/authSession";
import {
  abstractApi,
  useDeleteAbstractSubmissionMutation,
  useGetAbstractSubmissionsQuery,
  useGetInvitationsQuery,
  useGetUsersQuery,
  useInviteUserMutation,
  useLogoutMutation,
  useResendInvitationMutation,
  useUpdateAbstractStatusMutation,
} from "../services/abstractApi";

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api";

function getApiErrorMessage(error, action = "Request") {
  const { data, status } = error || {};

  if (typeof data === "string") return data;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.detail === "string") return data.detail;
  if (status === "FETCH_ERROR") return "Could not connect to the server.";

  return `${action} failed (${status || "unknown error"}).`;
}

function mapAbstractSubmission(submission) {
  const documentPath =
    typeof submission.document_path === "string"
      ? submission.document_path
      : "";

  return {
    id: submission.id,
    referenceNumber: submission.reference_number || "",
    title: submission.abstract_name || "",
    author: submission.author_name || "",
    email: submission.author_email || "",
    phone: submission.author_phone || "",
    institution: submission.institution || "",
    city: submission.city || "",
    country: submission.author_country || submission.country || "",
    category: submission.category || "",
    summary: submission.abstract_summary || "",
    documentPath,
    fileName: documentPath.split("/").pop() || "",
    submittedAt: submission.created_at || "",
    status: String(submission.status || ""),
  };
}

function getStatusLabel(status) {
  if (status === "pending") return "Pending";
  if (status === "approved") return "Approved";
  if (status === "rejected") return "Rejected";
  return status.replace(/_/g, " ") || "Unknown";
}

function getDocumentUrl(documentPath) {
  if (/^https?:\/\//i.test(documentPath)) return documentPath;

  const normalizedPath = documentPath.replace(/^\/+/, "");
  const storagePath = normalizedPath.startsWith("storage/")
    ? normalizedPath
    : `storage/${
        normalizedPath.startsWith("abstracts/")
          ? normalizedPath
          : `abstracts/${normalizedPath}`
      }`;
  const apiUrl = new URL(apiBaseUrl, window.location.origin);

  return new URL(storagePath, `${apiUrl.origin}/`).toString();
}

export default function AdminDashboard() {
  const { pathname } = useLocation();
  const isUsersPage = pathname === "/admin/users";
  const isAbstractsPage = pathname === "/admin/abstracts";
  const isInvitationsPage = pathname === "/admin/invitations";
  const isDashboardPage =
    !isUsersPage && !isAbstractsPage && !isInvitationsPage;
  const [authToken] = useState(() =>
    sessionStorage.getItem(authTokenStorageKey),
  );
  const [adminEmail] = useState(() =>
    sessionStorage.getItem(authUserEmailStorageKey),
  );
  const [adminName] = useState(() =>
    sessionStorage.getItem(authUserNameStorageKey),
  );
  const {
    data: submissions = [],
    isLoading: isLoadingSubmissions,
    isError: hasSubmissionError,
    error: submissionError,
  } = useGetAbstractSubmissionsQuery(authToken, {
    skip: !authToken || isUsersPage || isInvitationsPage,
  });
  const {
    data: users = [],
    isLoading: isLoadingUsers,
    isError: hasUsersError,
    error: usersError,
  } = useGetUsersQuery(authToken, {
    skip: !authToken || !isUsersPage,
  });
  const {
    data: invitations = [],
    isLoading: isLoadingInvitations,
    isError: hasInvitationsError,
    error: invitationsError,
  } = useGetInvitationsQuery(authToken, {
    skip: !authToken || !isInvitationsPage,
  });
  const [inviteUser, { isLoading: isInvitingUser }] = useInviteUserMutation();
  const [resendInvitation, { isLoading: isResendingInvitation }] =
    useResendInvitationMutation();
  const [updateAbstractStatus, { isLoading: isUpdatingStatus }] =
    useUpdateAbstractStatusMutation();
  const [deleteAbstractSubmission, { isLoading: isDeletingSubmission }] =
    useDeleteAbstractSubmissionMutation();
  const [toast, setToast] = useState(null);
  const [dismissedLoadError, setDismissedLoadError] = useState(null);
  const [resendingEmail, setResendingEmail] = useState("");
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState("");
  const [abstractDetail, setAbstractDetail] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [logout, { isLoading: isLoggingOut }] = useLogoutMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const abstracts = submissions.map(mapAbstractSubmission);
  const loadErrorSource = isUsersPage
    ? hasUsersError
      ? usersError
      : null
    : isInvitationsPage
      ? hasInvitationsError
        ? invitationsError
        : null
      : hasSubmissionError
        ? submissionError
        : null;
  const loadError = loadErrorSource
    ? getApiErrorMessage(
        loadErrorSource,
        isUsersPage
          ? "Loading users"
          : isInvitationsPage
            ? "Loading invitations"
            : "Loading abstracts",
      )
    : "";
  const pageErrorToast =
    loadError && dismissedLoadError !== loadErrorSource
      ? { type: "error", message: loadError }
      : null;
  const displayedToast = toast || pageErrorToast;
  const dismissToast = useCallback(() => {
    if (!toast && loadErrorSource) setDismissedLoadError(loadErrorSource);
    setToast(null);
  }, [loadErrorSource, toast]);

  if (!authToken) {
    return <Navigate to="/login" replace />;
  }

  if (isLoadingSubmissions && !isUsersPage && !isInvitationsPage) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-brand-light px-6">
        <p className="text-brand-blue">
          {isDashboardPage ? "Loading dashboard..." : "Loading abstracts..."}
        </p>
      </main>
    );
  }

  async function handleLogout() {
    let logoutError = "";

    try {
      await logout(authToken).unwrap();
    } catch (error) {
      logoutError = `Your local session was cleared, but server logout failed: ${getApiErrorMessage(error, "Logout")}`;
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
    setEditForm({ id: abstract.id, status: abstract.status });
    setToast(null);
  }

  function updateEditField(event) {
    setEditForm({
      ...editForm,
      [event.target.name]: event.target.value,
    });
  }

  async function handleEditSubmit(event) {
    event.preventDefault();
    setToast(null);

    try {
      await updateAbstractStatus({
        id: editForm.id,
        status: editForm.status,
        token: authToken,
      }).unwrap();
      setEditingId("");
      setToast({
        type: "success",
        message: "Abstract status updated successfully.",
      });
    } catch (updateError) {
      setToast({
        type: "error",
        message: getApiErrorMessage(updateError, "Updating status"),
      });
    }
  }

  async function handleDelete(abstract) {
    if (!window.confirm(`Permanently delete "${abstract.title}"?`)) {
      return;
    }

    setToast(null);

    try {
      await deleteAbstractSubmission({
        id: abstract.id,
        token: authToken,
      }).unwrap();
      setToast({
        type: "success",
        message: "Abstract deleted successfully.",
      });
    } catch (deleteError) {
      setToast({
        type: "error",
        message: getApiErrorMessage(deleteError, "Deleting abstract"),
      });
    }
  }

  async function handleInviteSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name"));
    const email = String(formData.get("email"));
    setToast(null);

    try {
      const result = await inviteUser({
        name,
        email,
        token: authToken,
      }).unwrap();

      setToast({
        type: "success",
        message:
          typeof result?.message === "string"
            ? result.message
            : `Invitation sent to ${email}.`,
      });
      setIsInviteModalOpen(false);
      form.reset();
    } catch (inviteError) {
      setToast({
        type: "error",
        message: getApiErrorMessage(inviteError, "Inviting user"),
      });
    }
  }

  async function handleResendInvitation(email) {
    setToast(null);
    setResendingEmail(email);

    try {
      const result = await resendInvitation({
        email,
        token: authToken,
      }).unwrap();

      setToast({
        type: "success",
        message:
          typeof result?.message === "string"
            ? result.message
            : `Invitation resent to ${email}.`,
      });
    } catch (resendError) {
      setToast({
        type: "error",
        message: getApiErrorMessage(resendError, "Resending invitation"),
      });
    } finally {
      setResendingEmail("");
    }
  }

  const normalizedSearch = search.trim().toLowerCase();
  const filteredAbstracts = abstracts.filter((abstract) =>
    [abstract.title, abstract.author, abstract.institution, abstract.category]
      .join(" ")
      .toLowerCase()
      .includes(normalizedSearch),
  );
  const pendingCount = abstracts.filter(
    (abstract) => abstract.status.toLowerCase() === "pending",
  ).length;
  const attachmentCount = abstracts.filter(
    (abstract) => abstract.documentPath,
  ).length;

  return (
    <main className="min-h-screen bg-brand-light">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 flex h-screen w-16 shrink-0 flex-col bg-brand-blue px-2 py-4 text-white sm:w-56 sm:px-4 sm:py-7 lg:w-64 lg:px-5">
          <Link
            to="/"
            aria-label="TVET CDACC home"
            className="flex justify-center"
          >
            <img
              src="/images/tvetcdacc.png"
              alt="TVET CDACC home"
              className="h-8 w-10 object-contain sm:h-14 sm:w-auto"
            />
          </Link>

          <p className="mt-8 hidden border-t border-white/15 pt-6 text-xs font-bold uppercase tracking-[0.18em] text-blue-200 sm:block">
            Admin workspace
          </p>
          <nav aria-label="Admin navigation" className="mt-4 space-y-2">
            <Link
              to="/admin/dashboard"
              aria-current={isDashboardPage ? "page" : undefined}
              aria-label="Dashboard"
              className={`flex items-center justify-center gap-3 rounded-lg px-2 py-3 font-semibold transition sm:justify-start sm:px-4 ${
                isDashboardPage
                  ? "bg-white/10 text-white"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              <FaTachometerAlt />
              <span className="hidden sm:inline">Dashboard</span>
            </Link>
            <Link
              to="/admin/abstracts"
              aria-current={isAbstractsPage ? "page" : undefined}
              aria-label="Abstract submissions"
              className={`flex items-center justify-center gap-3 rounded-lg px-2 py-3 font-semibold transition sm:justify-start sm:px-4 ${
                isAbstractsPage
                  ? "bg-white/10 text-white"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              <FaFileAlt />
              <span className="hidden sm:inline">Abstract submissions</span>
            </Link>
            <Link
              to="/admin/users"
              aria-current={isUsersPage ? "page" : undefined}
              aria-label="Manage users"
              className={`flex items-center justify-center gap-3 rounded-lg px-2 py-3 font-semibold transition sm:justify-start sm:px-4 ${
                isUsersPage
                  ? "bg-white/10 text-white"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              <FaUsers />
              <span className="hidden sm:inline">Manage users</span>
            </Link>
            <Link
              to="/admin/invitations"
              aria-current={isInvitationsPage ? "page" : undefined}
              aria-label="Invitations"
              className={`flex items-center justify-center gap-3 rounded-lg px-2 py-3 font-semibold transition sm:justify-start sm:px-4 ${
                isInvitationsPage
                  ? "bg-white/10 text-white"
                  : "text-blue-100 hover:bg-white/10 hover:text-white"
              }`}
            >
              <FaEnvelope />
              <span className="hidden sm:inline">Invitations</span>
            </Link>
          </nav>

          <p className="mt-auto hidden border-t border-white/15 pt-5 text-xs text-blue-200 sm:block">
            Admin workspace
          </p>
        </aside>

        <div className="min-w-0 flex-1">
          <section className="border-b border-slate-200 bg-white px-6 py-6">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-brand-orange">
                  TVET CDACC
                </p>
                <h1 className="mt-1 text-2xl font-bold text-brand-blue md:text-3xl">
                  {isUsersPage
                    ? "Manage Users"
                    : isAbstractsPage
                      ? "Abstract Submissions"
                      : isInvitationsPage
                        ? "Invitations"
                        : "Admin Dashboard"}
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

          {isDashboardPage && (
            <section id="dashboard-overview" className="px-6 py-8">
              <div className="mx-auto max-w-7xl">
                <h2 className="mb-5 text-xl font-bold text-brand-blue">
                  Overview
                </h2>
                <div className="grid gap-4 sm:grid-cols-3">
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
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/admin/abstracts"
                    className="rounded-lg bg-brand-blue px-4 py-2 font-semibold text-white transition hover:bg-blue-900"
                  >
                    View abstracts
                  </Link>
                  <Link
                    to="/admin/users"
                    className="rounded-lg border border-slate-200 px-4 py-2 font-semibold text-brand-blue transition hover:bg-white"
                  >
                    Manage users
                  </Link>
                </div>
              </div>
            </section>
          )}

          {isUsersPage && (
            <section id="users" className="px-6 py-8">
              <div className="mx-auto max-w-7xl">
                <h2 className="mb-5 text-xl font-bold text-brand-blue">
                  All users
                </h2>
                <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
                  {isLoadingUsers ? (
                    <p className="px-5 py-6 text-sm text-slate-500">
                      Loading users...
                    </p>
                  ) : hasUsersError ? null : users.length === 0 ? (
                    <p className="px-5 py-6 text-sm text-slate-500">
                      No users found.
                    </p>
                  ) : (
                    <table className="w-full min-w-[360px] text-left text-sm">
                      <thead className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-500">
                        <tr>
                          <th className="px-5 py-3">Name</th>
                          <th className="px-5 py-3">Email</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {users.map((user, index) => (
                          <tr key={user.id || user.email || index}>
                            <td className="px-5 py-4 font-medium text-slate-700">
                              {user.name || "—"}
                            </td>
                            <td className="px-5 py-4 text-slate-600">
                              {user.email || "—"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </section>
          )}

          {isInvitationsPage && (
            <section id="invitations" className="px-6 py-8">
              <div className="mx-auto max-w-7xl">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                  <h2 className="text-xl font-bold text-brand-blue">
                    Sent invitations
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setToast(null);
                      setIsInviteModalOpen(true);
                    }}
                    className="rounded-lg bg-brand-orange px-4 py-2 font-bold text-white transition hover:bg-orange-600"
                  >
                    Invite user
                  </button>
                </div>
                <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
                  {isLoadingInvitations ? (
                    <p className="px-5 py-6 text-sm text-slate-500">
                      Loading invitations...
                    </p>
                  ) : hasInvitationsError ? null : invitations.length === 0 ? (
                    <p className="px-5 py-6 text-sm text-slate-500">
                      No invitations found.
                    </p>
                  ) : (
                    <table className="w-full min-w-[640px] text-left text-sm">
                      <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                        <tr>
                          <th className="px-5 py-4">Name</th>
                          <th className="px-5 py-4">Email</th>
                          <th className="px-5 py-4">Status</th>
                          <th className="px-5 py-4">Invited</th>
                          <th className="px-5 py-4">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {invitations.map((invitation, index) => {
                          const email =
                            invitation.email || invitation.user?.email || "";
                          const name =
                            invitation.name || invitation.user?.name || "—";
                          const status = invitation.status || "Pending";
                          const sentAt =
                            invitation.created_at || invitation.sent_at;

                          return (
                            <tr
                              key={invitation.id || email || index}
                              className="align-middle"
                            >
                              <td className="px-5 py-4 font-medium text-slate-700">
                                {name}
                              </td>
                              <td className="px-5 py-4 text-slate-600">
                                {email || "—"}
                              </td>
                              <td className="px-5 py-4 capitalize text-slate-600">
                                {String(status).replace(/_/g, " ")}
                              </td>
                              <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                                {sentAt
                                  ? new Date(sentAt).toLocaleDateString()
                                  : "—"}
                              </td>
                              <td className="px-5 py-4">
                                <button
                                  type="button"
                                  onClick={() => handleResendInvitation(email)}
                                  disabled={!email || isResendingInvitation}
                                  className="inline-flex items-center gap-2 font-semibold text-brand-blue hover:text-brand-orange disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                  <FaEnvelope />
                                  {resendingEmail === email
                                    ? "Resending..."
                                    : "Resend"}
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </section>
          )}

          {isAbstractsPage && (
            <section id="submissions" className="px-6 py-8">
              <div className="mx-auto max-w-7xl">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="max-w-3xl text-sm leading-6 text-slate-600">
                    Abstracts are loaded from the submissions API. You can
                    update their review status, delete submissions, and download
                    uploaded documents.
                  </p>
                  <Link
                    to="/abstracts"
                    className="rounded-lg bg-brand-orange px-4 py-2 font-bold text-white transition hover:bg-orange-600"
                  >
                    Add submission
                  </Link>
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
                  <table className="w-full min-w-[1300px] text-left text-sm">
                    <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                      <tr>
                        <th className="px-5 py-4">Reference number</th>
                        <th className="px-5 py-4">Abstract title</th>
                        <th className="px-5 py-4">Lead author</th>
                        <th className="px-5 py-4">Phone</th>
                        <th className="px-5 py-4">Country</th>
                        <th className="px-5 py-4">Category</th>
                        <th className="px-5 py-4">Submitted</th>
                        <th className="px-5 py-4">Status</th>
                        <th className="px-5 py-4">Summary</th>
                        <th className="px-5 py-4">Document</th>
                        <th className="px-5 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredAbstracts.map((abstract) => (
                        <tr key={abstract.id} className="align-top">
                          <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-700">
                            {abstract.referenceNumber || "—"}
                          </td>
                          <td className="max-w-xs px-5 py-4">
                            <p className="max-w-48 truncate font-semibold text-brand-blue">
                              {abstract.title}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                setAbstractDetail({ abstract, field: "title" })
                              }
                              aria-label={`View full title for ${abstract.title}`}
                              className="mt-2 inline-flex items-center gap-2 font-semibold text-brand-blue hover:text-brand-orange"
                            >
                              <FaEye aria-hidden="true" />
                              View title
                            </button>
                          </td>
                          <td className="px-5 py-4">
                            <p className="font-medium text-slate-700">
                              {abstract.author}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {abstract.email}
                            </p>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                            {abstract.phone || "—"}
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            <p>{abstract.institution}</p>
                            <p className="mt-1 text-xs text-slate-500">
                              {[abstract.city, abstract.country]
                                .filter(Boolean)
                                .join(", ")}
                            </p>
                          </td>
                          <td className="px-5 py-4 text-slate-600">
                            {abstract.category || "—"}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                            {new Date(
                              abstract.submittedAt,
                            ).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-flex rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold text-brand-orange">
                              {getStatusLabel(abstract.status)}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <button
                              type="button"
                              onClick={() =>
                                setAbstractDetail({
                                  abstract,
                                  field: "summary",
                                })
                              }
                              aria-label={`View summary for ${abstract.title}`}
                              className="inline-flex items-center gap-2 font-semibold text-brand-blue hover:text-brand-orange"
                            >
                              <FaEye aria-hidden="true" />
                              View summary
                            </button>
                          </td>
                          <td className="px-5 py-4">
                            {abstract.documentPath ? (
                              <a
                                href={getDocumentUrl(abstract.documentPath)}
                                download={abstract.fileName}
                                className="inline-flex items-center gap-2 font-semibold text-brand-blue hover:text-brand-orange"
                              >
                                <FaDownload />
                                Download
                              </a>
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
                                aria-label={`Update status for ${abstract.title}`}
                                className="inline-flex items-center gap-1 font-semibold text-brand-blue hover:text-brand-orange"
                              >
                                <FaEdit /> Status
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(abstract)}
                                disabled={isDeletingSubmission}
                                aria-label={`Delete ${abstract.title}`}
                                className="inline-flex items-center gap-1 font-semibold text-red-600 hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-50"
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
                            colSpan={11}
                            className="px-5 py-12 text-center text-slate-500"
                          >
                            {search.trim()
                              ? "No abstracts match your search."
                              : "No abstracts have been submitted yet."}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {isInviteModalOpen && isInvitationsPage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <form
            onSubmit={handleInviteSubmit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-user-heading"
            className="my-8 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl md:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="invite-user-heading"
                  className="text-2xl font-bold text-brand-blue"
                >
                  Invite a user
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter the user’s name and email address.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsInviteModalOpen(false)}
                aria-label="Close invite form"
                className="rounded-lg px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            <div className="grid gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  Name
                </span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary"
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  Email
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-brand-secondary"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsInviteModalOpen(false)}
                className="rounded-lg border border-slate-200 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isInvitingUser}
                className="rounded-lg bg-brand-orange px-5 py-3 font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isInvitingUser ? "Sending invitation..." : "Invite user"}
              </button>
            </div>
          </form>
        </div>
      )}

      {abstractDetail && isAbstractsPage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="abstract-detail-heading"
            className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl md:p-8"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="abstract-detail-heading"
                  className="text-2xl font-bold text-brand-blue"
                >
                  {abstractDetail.field === "title"
                    ? "Abstract title"
                    : "Abstract summary"}
                </h2>
                {abstractDetail.field === "summary" && (
                  <p className="mt-2 text-sm font-semibold text-slate-600">
                    {abstractDetail.abstract.title}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setAbstractDetail(null)}
                aria-label="Close abstract details"
                className="rounded-lg px-3 py-1 text-2xl leading-none text-slate-500 hover:bg-slate-100"
              >
                ×
              </button>
            </div>
            <p className="whitespace-pre-wrap break-words leading-7 text-slate-700">
              {abstractDetail.field === "title"
                ? abstractDetail.abstract.title || "No title provided."
                : abstractDetail.abstract.summary || "No summary provided."}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setAbstractDetail(null)}
                className="rounded-lg bg-brand-blue px-5 py-3 font-semibold text-white hover:bg-blue-900"
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}

      {editingId && isAbstractsPage && (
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
                  Update review status
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Select one of the statuses supported by the submissions API.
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

            <div className="grid gap-4">
              <label className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-slate-700">
                  Review status
                </span>
                <select
                  required
                  name="status"
                  value={editForm.status}
                  onChange={updateEditField}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 outline-none focus:border-brand-secondary"
                >
                  {editForm.status &&
                    !["pending", "approved", "rejected"].includes(
                      editForm.status,
                    ) && (
                      <option value={editForm.status}>
                        {getStatusLabel(editForm.status)}
                      </option>
                    )}
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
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
                disabled={isUpdatingStatus}
                className="rounded-lg bg-brand-orange px-5 py-3 font-bold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isUpdatingStatus ? "Updating..." : "Update status"}
              </button>
            </div>
          </form>
        </div>
      )}
      {displayedToast && (
        <Toast
          type={displayedToast.type}
          message={displayedToast.message}
          onClose={dismissToast}
        />
      )}
    </main>
  );
}
