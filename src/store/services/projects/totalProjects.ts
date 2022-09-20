import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Project } from '@samudai_xyz/gateway-consumer-types/dist/types';
import {
  addProjectsByMemberResponse,
  getProjectByMemberIdQRequest,
  getProjectByMemberIdResponse,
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
  }),
});

export const { useAddProjectsByMemberMutation, useGetProjectByMemberIdMutation } =
  projectApi;
