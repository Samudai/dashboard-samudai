import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import store from 'store/store';
import { getDaoResponse } from './model';
import { DAO } from '@samudai_xyz/gateway-consumer-types';

require('dotenv').config();

const jwt = localStorage.getItem('jwt');
export const daoApi = createApi({
  reducerPath: 'daoApi',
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
  tagTypes: ['dao'],
  endpoints: (builder) => ({
    getDao: builder.query<getDaoResponse, string>({
      query: (memberId) => `/api/dao/getformember/${memberId}`,
    }),
    updateDao: builder.mutation<DAO, any>({
      query: (body) => ({
        url: `/api/dao/update`,
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useGetDaoQuery, useLazyGetDaoQuery, useUpdateDaoMutation } = daoApi;
