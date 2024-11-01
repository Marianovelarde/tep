import { BACKEND_URL } from "@/constants/urlsConstants";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { createSlice } from "@reduxjs/toolkit";

// RTK Query - API Setup
export const levelsApi = createApi({
  reducerPath: "levelsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BACKEND_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = getState().user.token;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getLevels: builder.query({
      query: () => ({
        url: "/asignatures",
        method: "GET",
      }),
    }),
  }),
});

export const { useGetLevelsQuery } = levelsApi;

// Slice setup
const initialState = {
  levels: null,
};

const levelsSlice = createSlice({
  name: "levels",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(
      levelsApi.endpoints.getLevels.matchFulfilled,
      (state, { payload }) => {
        state.levels = payload;
      }
    );
  },
});

export const listLevels = (state) => state.levels.levels;
export default levelsSlice.reducer;
export const levelsApiReducerPath = levelsApi.reducerPath;
