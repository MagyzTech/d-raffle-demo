import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query";

const createRequest = (url, token) => ({
  url,
  headers: { access_token: token },
});

export const userApi = createApi({
  reducerPath: "userApi",
  baseQuery: fetchBaseQuery({ baseUrl: process.env.SERVER_HOST }),
  endpoints: (builder) => ({
    getUser: builder.query({
      query: (token) => createRequest("/user", token),
    }),
  }),
});

export const { useGetUserQuery } = userApi;

// export default userApi.reducer;
