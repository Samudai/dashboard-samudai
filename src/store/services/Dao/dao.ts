import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { getDaoResponse } from './model';

require('dotenv').config();

const jwt = localStorage.getItem('jwt');
export const daoApi = createApi({
  reducerPath: 'daoApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_GATEWAY,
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
