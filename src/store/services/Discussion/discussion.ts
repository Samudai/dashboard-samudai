import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import store from 'store/store';
import {
  creatDiscussionRequest,
  createMessageReq,
  getDiscussionResponse,
  getMessageResponse,
} from './model';

require('dotenv').config();
const jwt = localStorage.getItem('jwt');

export const discussionApi = createApi({
  reducerPath: 'discussionApi',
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
  tagTypes: ['discussion', 'message'],
  endpoints: (builder) => ({
    getMessages: builder.query<getMessageResponse, string>({
      query: (id) => `/api/discussion/message/${id}`,
      providesTags: ['message', 'discussion'],
    }),
    createMessage: builder.mutation<any, createMessageReq>({
      query: (body) => ({
        url: `/api/discussion/message/create`,
        method: 'POST',
        body,
        // headers: { daoId: daoId },
      }),
      invalidatesTags: ['message', 'discussion'],
    }),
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

export const {
  useCreateDiscussionMutation,
  useGetDiscussionsMutation,
  useLazyGetMessagesQuery,
  useCreateMessageMutation,
} = discussionApi;
