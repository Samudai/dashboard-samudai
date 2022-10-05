import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { creatDiscussionRequest } from './model';

require('dotenv').config();
const jwt = localStorage.getItem('jwt');

export const discussionApi = createApi({
  reducerPath: 'discussionApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_GATEWAY,
    prepareHeaders: (headers, { getState }) => {
      if (!!jwt) {
        headers.set('authorization', `Bearer ${jwt}`);
      }
      return headers;
    },
  }),
  tagTypes: ['discussion'],
  endpoints: (builder) => ({
    // getRoles: builder.query<getRolesResponse, string>({
    //   query: (id) => `api/dao/role/get/${id}`,
    // }),
    createDiscussion: builder.mutation<any, creatDiscussionRequest>({
      query: ({ main }) => ({
        url: `/api/discussion/create`,
        method: 'POST',
        main,
        // headers: { daoId: daoId },
      }),
      invalidatesTags: ['discussion'],
    }),
  }),
});

export const { useCreateDiscussionMutation } = discussionApi;
