import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const abstractApi = createApi({
  reducerPath: "abstractApi",
  tagTypes: ["AbstractSubmission", "User", "Invitation"],
  baseQuery: fetchBaseQuery({
    baseUrl:
      import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/login",
        method: "POST",
        body: credentials,
      }),
    }),
    forgotPassword: builder.mutation({
      query: (body) => ({
        url: "/forgot-password",
        method: "POST",
        body,
      }),
    }),
    logout: builder.mutation({
      query: (token) => ({
        url: "/logout",
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
    }),
    getAbstractSubmissions: builder.query({
      query: (token) => ({
        url: "/abstract-submissions",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      transformResponse: (response) => {
        if (Array.isArray(response)) return response;
        if (Array.isArray(response?.data)) return response.data;

        throw new Error(
          "The abstract submissions API returned an invalid response.",
        );
      },
      providesTags: (result) =>
        result
          ? [
              { type: "AbstractSubmission", id: "LIST" },
              ...result.map(({ id }) => ({
                type: "AbstractSubmission",
                id,
              })),
            ]
          : [{ type: "AbstractSubmission", id: "LIST" }],
    }),
    getUsers: builder.query({
      query: (token) => ({
        url: "/users",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      transformResponse: (response) => {
        if (Array.isArray(response)) return response;
        if (Array.isArray(response?.data)) return response.data;

        throw new Error("The users API returned an invalid response.");
      },
      providesTags: [{ type: "User", id: "LIST" }],
    }),
    inviteUser: builder.mutation({
      query: ({ email, name, token }) => ({
        url: "/invite",
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: { email, name },
      }),
      invalidatesTags: [
        { type: "User", id: "LIST" },
        { type: "Invitation", id: "LIST" },
      ],
    }),
    acceptInvitation: builder.mutation({
      query: ({ token, password, password_confirmation }) => ({
        url: `/invite/accept/${encodeURIComponent(token)}`,
        method: "POST",
        body: { password, password_confirmation },
      }),
    }),
    getInvitations: builder.query({
      query: (token) => ({
        url: "/invitations",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      transformResponse: (response) => {
        if (Array.isArray(response)) return response;
        if (Array.isArray(response?.data)) return response.data;

        throw new Error("The invitations API returned an invalid response.");
      },
      providesTags: [{ type: "Invitation", id: "LIST" }],
    }),
    resendInvitation: builder.mutation({
      query: ({ email, token }) => ({
        url: "/invite/resend",
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: { email },
      }),
      invalidatesTags: [{ type: "Invitation", id: "LIST" }],
    }),
    updateAbstractStatus: builder.mutation({
      query: ({ id, status, token }) => ({
        url: `/abstract-submissions/${encodeURIComponent(id)}/status`,
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "AbstractSubmission", id },
        { type: "AbstractSubmission", id: "LIST" },
      ],
    }),
    deleteAbstractSubmission: builder.mutation({
      query: ({ id, token }) => ({
        url: `/abstract-submissions/${encodeURIComponent(id)}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "AbstractSubmission", id },
        { type: "AbstractSubmission", id: "LIST" },
      ],
    }),
    submitAbstract: builder.mutation({
      query: (body) => ({
        url: "/abstract-submissions",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useForgotPasswordMutation,
  useLogoutMutation,
  useGetAbstractSubmissionsQuery,
  useGetUsersQuery,
  useInviteUserMutation,
  useAcceptInvitationMutation,
  useGetInvitationsQuery,
  useResendInvitationMutation,
  useUpdateAbstractStatusMutation,
  useDeleteAbstractSubmissionMutation,
  useSubmitAbstractMutation,
} = abstractApi;
