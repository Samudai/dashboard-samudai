import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  LoginRequest,
  LoginResponse,
  discordRequest,
  getLatestDaoForMemberResponse,
  onBoardingUpdateResponse,
  onboardingUpdateRequest,
  uploadProfilePicRequest,
} from './model';

const jwt = localStorage.getItem('jwt');
export const loginApi = createApi({
  reducerPath: 'loginApi',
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
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (body) => ({
        url: `/api/member/login`,
        method: 'POST',
        body,
      }),
    }),
    discord: builder.mutation<any, discordRequest>({
      query: (body) => ({
        url: `/api/member/linkdiscord`,
        method: 'POST',
        body,
      }),
    }),
    uploadProfilePic: builder.mutation<any, FormData>({
      query: (body) => ({
        url: `/api/member/uploadProfilePictrue`,
        // mode: 'no-cors',
        headers: { 'Content-type': 'image/jpeg' },
        method: 'POST',
        body,
      }),
    }),
    onboardingUpdate: builder.mutation<onBoardingUpdateResponse, onboardingUpdateRequest>(
      {
        query: (body) => ({
          url: `/api/member/completeOnboarding`,
          method: 'POST',
          body,
        }),
      }
    ),
    getLatestDaoForMember: builder.query<getLatestDaoForMemberResponse, string>({
      query: (memberId) => `/api/dao/getlastestdao/${memberId}`,
    }),
  }),
});

export const {
  useLoginMutation,
  useDiscordMutation,
  useOnboardingUpdateMutation,
  useUploadProfilePicMutation,
  useGetLatestDaoForMemberQuery,
  useLazyGetLatestDaoForMemberQuery,
} = loginApi;
