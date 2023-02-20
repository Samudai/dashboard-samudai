import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import store from 'store/store';
import {
  createOpportunityRequest,
  getOpportunityByDaoIdResponse,
  getOpportunityByIdResponse,
} from './model';

require('dotenv').config();

const jwt = localStorage.getItem('jwt');
export const jobsApi = createApi({
  reducerPath: 'jobsApi',
  tagTypes: ['Jobs', 'Bounty', 'Applicants', 'Project'],
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_GATEWAY,
    prepareHeaders: (headers, { getState }) => {
      if (true) {
        headers.set('authorization', `Bearer ${localStorage.getItem('jwt')}`);
        headers.set('daoId', store.getState().commonReducer.activeDao);
        // headers.set('taskid', store.getState().commonReducer.taskid);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getOpportunityById: builder.query<getOpportunityByIdResponse, string>({
      query: (jobid) => `/api/jobs/get/${jobid}`,
      providesTags: ['Jobs'],
    }),
    getOpportunityByDAOId: builder.query<getOpportunityByDaoIdResponse, string>({
      query: (daoid) => `/api/jobs/list/${daoid}`,
      providesTags: ['Jobs'],
    }),
    getPublicOpportunities: builder.query<getOpportunityByDaoIdResponse, void>({
      query: () => `/api/jobs/publiclist`,
      providesTags: ['Jobs'],
    }),
    createOpportunity: builder.mutation<void, createOpportunityRequest>({
      query: (body) => ({
        url: `/api/jobs/create`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Jobs'],
    }),
    updateOpportunity: builder.mutation<void, createOpportunityRequest>({
      query: (body) => ({
        url: `/api/jobs/update`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Jobs'],
    }),
  }),
});

export const {
  useGetOpportunityByIdQuery,
  useGetOpportunityByDAOIdQuery,
  useLazyGetOpportunityByDAOIdQuery,
  useLazyGetPublicOpportunitiesQuery,
  useCreateOpportunityMutation,
  useUpdateOpportunityMutation,
} = jobsApi;
