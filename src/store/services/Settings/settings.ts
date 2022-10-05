import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { createAccessRequest, getAccessResponse, getRolesResponse } from './model';

require('dotenv').config();
const jwt = localStorage.getItem('jwt');

export const settingsApi = createApi({
  reducerPath: 'settingsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_GATEWAY,
    prepareHeaders: (headers, { getState }) => {
      if (!!jwt) {
        headers.set('authorization', `Bearer ${jwt}`);
      }
      return headers;
    },
  }),
  tagTypes: ['roles', 'access'],
  endpoints: (builder) => ({
    getRoles: builder.query<getRolesResponse, string>({
      query: (id) => `api/dao/role/get/${id}`,
      providesTags: ['roles'],
    }),
    getAccess: builder.query<getAccessResponse, string>({
      query: (id) => `api/access/get/${id}`,
      providesTags: ['access'],
    }),
    createAccess: builder.mutation<any, createAccessRequest>({
      query: ({ main, daoId }) => ({
        url: `/api/access/create`,
        method: 'POST',
        main,
        headers: { daoId: daoId },
      }),
      invalidatesTags: ['access'],
    }),
    updateAccess: builder.mutation<any, createAccessRequest>({
      query: ({ main, daoId }) => ({
        url: `/api/access/update`,
        method: 'POST',
        main,
        headers: { daoId: daoId },
      }),
      invalidatesTags: ['access'],
    }),
  }),
});

export const {
  useCreateAccessMutation,
  useLazyGetRolesQuery,
  useUpdateAccessMutation,
  useLazyGetAccessQuery,
} = settingsApi;
