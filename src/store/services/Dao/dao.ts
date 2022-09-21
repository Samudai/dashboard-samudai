import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getDaoResponse } from './model';

const jwt = localStorage.getItem('jwt');
export const daoApi = createApi({
  reducerPath: 'daoApi',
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
    getDao: builder.query<getDaoResponse, string>({
      query: (memberId) => `/api/dao/getformember/${memberId}`,
    }),
  }),
});

export const { useGetDaoQuery, useLazyGetDaoQuery } = daoApi;
