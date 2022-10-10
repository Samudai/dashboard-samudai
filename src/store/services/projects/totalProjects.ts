import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Project } from '@samudai_xyz/gateway-consumer-types/dist/types';
import store from 'store/store';
import {
  IGetNotionProperties,
  addColumnRequest,
  addCommentRequest,
  addProjectsByMemberResponse,
  createTaskRequest,
  createTaskResponse,
  getAccessResponse,
  getDepartmentByDaoIdResponse,
  getNotionDatabaseResponse,
  getProjectByIdResponse,
  getProjectByLinkResponse,
  getProjectByMemberIdQRequest,
  getProjectByMemberIdResponse,
  getTaskByTaskIdResponse,
  getTasksByProjectIdResponse,
  importNotionRequest,
  personalTaskResponse,
  updateColumnsRequest,
  updatePositionRequest,
  updateProjectAccessRequest,
} from './model';

require('dotenv').config();

const jwt = localStorage.getItem('jwt');
export const projectApi = createApi({
  reducerPath: 'projectApi',
  tagTypes: ['Task', 'Project'],
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_GATEWAY,
    prepareHeaders: (headers, { getState }) => {
      if (true) {
        headers.set('authorization', `Bearer ${store.getState().commonReducer.jwt}`);
        headers.set('daoId', store.getState().commonReducer.activeDao);
        headers.set('projectid', store.getState().commonReducer.projectid);
      }
      return headers;
    },
  }),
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
      invalidatesTags: ['Project'],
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
      invalidatesTags: ['Project'],
    }),
    getProjectAccess: builder.query<getAccessResponse, string>({
      query: (id) => `/api/projectaccess/get/${id}`,
    }),
    getProjectById: builder.query<getProjectByIdResponse, string>({
      query: (id) => `/api/project/${id}`,
      providesTags: ['Task'],
    }),
    getProjectByLinkId: builder.query<getProjectByLinkResponse, string>({
      query: (id) => `/api/project/getall/${id}`,
      providesTags: ['Task'],
    }),
    getTasksByProjectId: builder.query<getTasksByProjectIdResponse, string>({
      query: (id) => `/api/task/alltask/${id}`,
      providesTags: ['Task'],
    }),
    getPersonalTasks: builder.query<personalTaskResponse, string>({
      query: (id) => `/api/task/get/personaltask/${id}`,
      providesTags: ['Task'],
    }),
    getAssignedTask: builder.query<personalTaskResponse, string>({
      query: (id) => `/api/task/get/assignedtask/${id}`,
      providesTags: ['Task'],
    }),
    getRepos: builder.query<any, string>({
      query: (id) => `/api/plugin/githubapp/getrepos/${id}`,
    }),
    checkGithubRepos: builder.query<any, string>({
      query: (id) => `/api/plugin/githubapp/exists/${id}`,
    }),
    getDepartmentByDaoId: builder.query<getDepartmentByDaoIdResponse, string>({
      query: (id) => `/api/dao/department/get/${id}`,
    }),
    createTask: builder.mutation<createTaskResponse, createTaskRequest>({
      query: (body) => ({
        url: `/api/task/create`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Task'],
    }),
    updateProjectAccess: builder.mutation<any, updateProjectAccessRequest>({
      query: (body) => ({
        url: `/api/projectaccess/update/access`,
        method: 'POST',
        body,
      }),
    }),
    updateColumns: builder.mutation<any, updateColumnsRequest>({
      query: (body) => ({
        url: `/api/task/update/column`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Task'],
    }),
    updateRow: builder.mutation<any, updatePositionRequest>({
      query: (body) => ({
        url: `/api/task/update/position`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Task'],
    }),
    importNotion: builder.mutation<any, importNotionRequest>({
      query: (body) => ({
        url: `/api/plugin/notion/importdatabase`,
        method: 'POST',
        body,
      }),
    }),
    addComments: builder.mutation<void, addCommentRequest>({
      query: (body) => ({
        url: `/api/comment/create`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Task', 'Project'],
    }),
    addColumn: builder.mutation<void, addColumnRequest>({
      query: (body) => ({
        url: `/api/project/update/columns`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Task', 'Project'],
    }),
    getNotionDatabase: builder.mutation<getNotionDatabaseResponse, { member_id: string }>(
      {
        query: (body) => ({
          url: `/api/plugin/notion/getalldatabase`,
          method: 'POST',
          body,
        }),
      }
    ),
    getNotionProperties: builder.mutation<
      IGetNotionProperties,
      { member_id: string; database_id: string }
    >({
      query: (body) => ({
        url: `/api/plugin/notion/getdatabaseproperties`,
        method: 'POST',
        body,
      }),
    }),
    getTaskDetails: builder.query<getTaskByTaskIdResponse, string>({
      query: (id) => `/api/task/${id}`,
      providesTags: ['Task'],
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
  useAddCommentsMutation,
  useGetTaskDetailsQuery,
  useLazyGetTaskDetailsQuery,
  useGetNotionDatabaseMutation,
  useGetNotionPropertiesMutation,
  useLazyGetDepartmentByDaoIdQuery,
  useImportNotionMutation,
  useGetProjectByLinkIdQuery,
  useAddColumnMutation,
  useUpdateColumnsMutation,
  useUpdateRowMutation,
  useLazyGetPersonalTasksQuery,
  useGetPersonalTasksQuery,
  useGetAssignedTaskQuery,
  useLazyGetReposQuery,
  useLazyCheckGithubReposQuery,
  useLazyGetProjectAccessQuery,
  useUpdateProjectAccessMutation,
} = projectApi;
