import { configureStore } from "@reduxjs/toolkit";
import { abstractApi } from "../services/abstractApi";

export const store = configureStore({
  reducer: {
    [abstractApi.reducerPath]: abstractApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(abstractApi.middleware),
});
