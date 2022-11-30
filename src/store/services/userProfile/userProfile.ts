import {
  addProjectsByMemberResponse,
  getProjectByMemberIdQRequest,
  getProjectByMemberIdResponse,
} from '../projects/model';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Project } from '@samudai_xyz/gateway-consumer-types';
import store from 'store/store';
import {
  createConnectionReq,
  getClanByMemberIdRequest,
  getMemberByIdResponse,
  searchMemberRes,
  updateConnectionReq,
  updateMemberReq,
} from './model';

require('dotenv').config();

const jwt = localStorage.getItem('jwt');

export const userProfileApi = createApi({
  reducerPath: 'userProfileApi',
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
  tagTypes: ['Project', 'Member', 'Connections'],
  endpoints: (builder) => ({
    getConnectionsByReceiverId: builder.query<any, string>({
      query: (id) => `/api/member/connection/receiver/${id}`,
      providesTags: ['Connections'],
    }),
    getConnectionsByMemberId: builder.query<any, string>({
      query: (id) => `/api/member/connection/list/${id}`,
      providesTags: ['Connections'],
    }),
    getConnectionsBySenderId: builder.query<any, string>({
      query: (id) => `/api/member/connection/sender/${id}`,
      providesTags: ['Connections'],
    }),
    getConnectionStatus: builder.query<{ data: null | { status: string } }, string>({
      query: (id) => `/api/member/connection/status/${id}`,
      providesTags: ['Connections'],
    }),

    updateConnection: builder.mutation<any, updateConnectionReq>({
      query: (body) => ({
        url: `/api/member/connection/update`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Connections'],
    }),
    getProjectByMemberId: builder.mutation<
      getProjectByMemberIdResponse,
      getProjectByMemberIdQRequest
    >({
      query: (body) => ({
        url: `/api/project/get/bymemberdao`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Project'],
    }),
    getAllProjectByMemberId: builder.mutation<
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
    getMemberById: builder.mutation<getMemberByIdResponse, getClanByMemberIdRequest>({
      query: (body) => ({
        url: `/api/member/fetch`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Member'],
    }),
    updateMember: builder.mutation<any, updateMemberReq>({
      query: (body) => ({
        url: `/api/member/update`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Member'],
    }),
    createConnection: builder.mutation<any, createConnectionReq>({
      query: (body) => ({
        url: `/api/member/connection/create`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Connections'],
    }),
    updateSkills: builder.mutation<any, { memberId: string; skills: string[] }>({
      query: (body) => ({
        url: `/api/member/update/skills`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Member'],
    }),
    updateSubDomain: builder.mutation<any, { memberId: string; subdomain: string }>({
      query: (body) => ({
        url: `/api/member/update/subdomain`,
        method: 'POST',
        body,
      }),
    }),
    searchMember: builder.query<searchMemberRes, string>({
      query: (value) => `/api/search/member/?query=${value}`,
    }),
  }),
});

export const {
  useLazyGetConnectionsByMemberIdQuery,
  useLazyGetConnectionsByReceiverIdQuery,
  useLazyGetConnectionsBySenderIdQuery,
  useLazyGetConnectionStatusQuery,
  useGetMemberByIdMutation,
  useAddProjectsByMemberMutation,
  useGetProjectByMemberIdMutation,
  useGetAllProjectByMemberIdMutation,
  useCreateConnectionMutation,
  useUpdateMemberMutation,
  useLazySearchMemberQuery,
  useUpdateSubDomainMutation,
  useUpdateSkillsMutation,
  useUpdateConnectionMutation,
} = userProfileApi;
