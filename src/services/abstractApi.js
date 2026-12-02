import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const abstractApi = createApi({
  reducerPath: "abstractApi",
  baseQuery: fetchBaseQuery({
    baseUrl:
      import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api",
  }),
  endpoints: (builder) => ({
    submitAbstract: builder.mutation({
      query: (body) => ({
        url: "/abstract-submissions",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useSubmitAbstractMutation } = abstractApi;
