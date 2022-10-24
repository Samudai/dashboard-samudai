import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { DAO } from '@samudai_xyz/gateway-consumer-types';
import store from 'store/store';
import { getDaoMembersResponse, getDaoResponse, getSingleDaoResponse } from './model';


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
    getDaoMembers: builder.query<getDaoMembersResponse, string>({
      query: (daoId) => `/api/dao/member/getall/${daoId}`,
    }),
    getDaoByDaoId: builder.query<getSingleDaoResponse, string>({
      query: (daoId) => `/api/dao/get/${daoId}`,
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

export const {
  useGetDaoQuery,
  useLazyGetDaoQuery,
  useLazyGetDaoMembersQuery,
  useGetDaoByDaoIdQuery,
  useLazyGetDaoByDaoIdQuery,
  useUpdateDaoMutation,
} = daoApi;