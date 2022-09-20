import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getMemberByIdResponse } from './model';

const jwt = localStorage.getItem('jwt');

export const userProfileApi = createApi({
  reducerPath: 'userProfileApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dev-gcn.samudai.xyz/',
    prepareHeaders: (headers, { getState }) => {
      if (!!jwt) {
        headers.set('authorization', `Bearer ${jwt}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getMemberById: builder.query<getMemberByIdResponse, string>({
      query: (id) => `/api/member/${id}`,
    }),
  }),
});

export const { useGetMemberByIdQuery, useLazyGetMemberByIdQuery } = userProfileApi;
