import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import store from 'store/store';
import { getClanByMemberIdRequest, getMemberByIdResponse } from './model';

require('dotenv').config();

const jwt = localStorage.getItem('jwt');

export const userProfileApi = createApi({
  reducerPath: 'userProfileApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_GATEWAY,
    prepareHeaders: (headers, { getState }) => {
      if (!!jwt) {
        headers.set('authorization', `Bearer ${store.getState().commonReducer.jwt}`);
        headers.set('daoId', store.getState().commonReducer.activeDao);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getMemberById: builder.mutation<getMemberByIdResponse, getClanByMemberIdRequest>({
      query: (body) => ({
        url: `/api/member/fetch`,
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useGetMemberByIdMutation } = userProfileApi;
