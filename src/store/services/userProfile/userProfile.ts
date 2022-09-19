import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getMemberByIdResponse } from './model';

export const userProfileApi = createApi({
  reducerPath: 'userProfileApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dev-gcn.samudai.xyz/' }),
  endpoints: (builder) => ({
    getMemberById: builder.query<getMemberByIdResponse, string>({
      query: (id) => `/api/member/${id}`,
    }),
  }),
});

export const { useGetMemberByIdQuery, useLazyGetMemberByIdQuery } = userProfileApi;
