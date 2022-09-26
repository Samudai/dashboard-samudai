import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Project } from '@samudai_xyz/gateway-consumer-types/dist/types';
import {
  addProjectsByMemberResponse,
  createTaskRequest,
  createTaskResponse,
  getProjectByIdResponse,
  getProjectByMemberIdQRequest,
  getProjectByMemberIdResponse,
  getTasksByProjectIdResponse,
} from './model';

const jwt = localStorage.getItem('jwt');
export const projectApi = createApi({
  reducerPath: 'projectApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dev-gcn.samudai.xyz/',
    prepareHeaders: (headers, { getState }) => {
      if (!!jwt) {
        headers.set('authorization', `Bearer ${jwt}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Task'],
  endpoints: (builder) => ({
    getProjectByMemberId: builder.mutation<
      getProjectByMemberIdResponse,
      getProjectByMemberIdQRequest
    >({
      query: (body) => ({
        url: `/api/project/get/bymember`,
        method: 'POST',
        body,
      }),
    }),
    addProjectsByMember: builder.mutation<
      addProjectsByMemberResponse,
      { project: Project }
    >({
      query: (body) => ({
        url: `/api/project/create`,
        method: 'POST',
        body,
      }),
    }),
    getProjectById: builder.query<getProjectByIdResponse, string>({
      query: (id) => `/api/project/${id}`,
      providesTags: ['Task'],
    }),
    getTasksByProjectId: builder.query<getTasksByProjectIdResponse, string>({
      query: (id) => `/api/task/alltask/${id}`,
      providesTags: ['Task'],
    }),
    createTask: builder.mutation<createTaskResponse, createTaskRequest>({
      query: (body) => ({
        url: `/api/task/create`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Task'],
    }),
  }),
});

export const {
  useAddProjectsByMemberMutation,
  useGetProjectByMemberIdMutation,
  useGetProjectByIdQuery,
  useGetTasksByProjectIdQuery,
  useLazyGetTasksByProjectIdQuery,
  useCreateTaskMutation,
} = projectApi;
