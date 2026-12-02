import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const abstractApi = createApi({
  reducerPath: "abstractApi",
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
  useSubmitAbstractMutation,
} = abstractApi;
