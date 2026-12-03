import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const abstractApi = createApi({
  reducerPath: "abstractApi",
  tagTypes: ["AbstractSubmission"],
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
  useLogoutMutation,
  useGetAbstractSubmissionsQuery,
  useUpdateAbstractStatusMutation,
  useDeleteAbstractSubmissionMutation,
  useSubmitAbstractMutation,
} = abstractApi;
