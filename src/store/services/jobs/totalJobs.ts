import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { JobFile } from '@samudai_xyz/gateway-consumer-types/dist/types';
import store from 'store/store';
import { createApplicantRequest, createBountyRequest, createOpportunityRequest, getBountyByDaoIdResponse, getOpportunityByDaoIdResponse, getOpportunityByIdResponse, getSkillsForJob } from './model';


require('dotenv').config();

const jwt = localStorage.getItem('jwt');
export const jobsApi = createApi({
  reducerPath: 'jobsApi',
  tagTypes: ['Jobs', 'Bounty', 'Applicants', 'Project', 'JobsSkills'],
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
    getOpenBounties: builder.query<getBountyByDaoIdResponse, void>({
      query: () => `/api/bounty/get/openlist`,
      providesTags: ['Bounty'],
    }),
    getSkillListForJob: builder.query<getSkillsForJob, void>({
      query: () => `/api/skill/list/job`,
      providesTags: ['JobsSkills'],
    }),
    uploadJobFile: builder.mutation<any, JobFile>({
      query: (body) => ({
        url: `/api/jobsFile/create`,
        method: 'POST',
        body,
      }),
    }),
    createOpportunity: builder.mutation<any, createOpportunityRequest>({
      query: (body) => ({
        url: `/api/jobs/create`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Jobs'],
    }),
    createBounty: builder.mutation<any, createBountyRequest>({
      query: (body) => ({
        url: `/api/bounty/create`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Bounty'],
    }),
    createApplicant: builder.mutation<any, createApplicantRequest>({
      query: (body) => ({
        url: `/api/applicant/create`,
        method: 'POST',
        body,
      }),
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
  useLazyGetSkillListForJobQuery,
  useGetSkillListForJobQuery,
  useLazyGetOpportunityByDAOIdQuery,
  useLazyGetPublicOpportunitiesQuery,
  useLazyGetOpenBountiesQuery,
  useCreateOpportunityMutation,
  useCreateBountyMutation,
  useCreateApplicantMutation,
  useUpdateOpportunityMutation,
} = jobsApi;