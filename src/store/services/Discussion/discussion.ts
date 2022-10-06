import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { creatDiscussionRequest, getDiscussionResponse } from './model';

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
    // getDiscussions: builder.query<any, string>({
    //   query: (id) => `/api/discussion/getall/${id}`,
    //   providesTags: ['discussion'],
    // }),
    getDiscussions: builder.mutation<getDiscussionResponse, string>({
      query: (id) => ({
        url: `/api/discussion/getall/${id}`,
        method: 'POST',
        // headers: { daoId: daoId },
      }),
      invalidatesTags: ['discussion'],
    }),
    createDiscussion: builder.mutation<any, creatDiscussionRequest>({
      query: (body) => ({
        url: `/api/discussion/create`,
        method: 'POST',
        body,
        // headers: { daoId: daoId },
      }),
      invalidatesTags: ['discussion'],
    }),
  }),
});

export const { useCreateDiscussionMutation, useGetDiscussionsMutation } = discussionApi;
