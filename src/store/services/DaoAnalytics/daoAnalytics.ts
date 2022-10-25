import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import store from 'store/store';

require('dotenv').config();
const jwt = localStorage.getItem('jwt');

export const daoAnalyticsApi = createApi({
  reducerPath: 'daoAnalytics',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_GATEWAY,
    prepareHeaders: (headers, { getState }) => {
      if (true) {
        headers.set('authorization', `Bearer ${localStorage.getItem('jwt')}`);
        headers.set('daoId', store.getState().commonReducer.activeDao);
      }
      return headers;
    },
  }),
  tagTypes: ['discussion', 'message'],
  endpoints: (builder) => ({
    getPageVisits: builder.query<any, string>({
      query: (id) => `/api/dao/analytics/dao/${id}`,
    }),
  }),
});

export const { useLazyGetPageVisitsQuery } = daoAnalyticsApi;
