import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { DiscoveryDaoResp, DiscoveryMemberResp, FavDAOReq } from './model';

require('dotenv').config();

const jwt = localStorage.getItem('jwt');
export const discoveryApi = createApi({
  reducerPath: 'discoveryApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_GATEWAY,
    prepareHeaders: (headers, { getState }) => {
      if (true) {
        headers.set('authorization', `Bearer ${localStorage.getItem('jwt')}`);
      }
      return headers;
    },
  }),
  tagTypes: ['dao'],
  endpoints: (builder) => ({
    discoveryDao: builder.query<DiscoveryDaoResp, void>({
      query: () => `/api/discovery/dao`,
    }),
    discoveryMember: builder.query<DiscoveryMemberResp, void>({
      query: () => `/api/discovery/member`,
    }),
    getFavDaos: builder.query<DiscoveryMemberResp, string>({
      query: (memberId) => `/api/favourites/get/${memberId}`,
    }),
    removeFavDao: builder.query<any, string>({
      query: (daoId) => `/api/dao/favourites/delete/${daoId}`,
    }),
    createFavDao: builder.mutation<any, FavDAOReq>({
      query: (body) => ({
        url: `/api/dao/favourites/create`,
        method: 'POST',
        body,
      }),
    }),
    // removeFavDao: builder.mutation<any, string>({
    //   query: (id) => ({
    //     url: `/api/dao/favourites/delete/${id}`,
    //     method: 'POST',
    //     body,
    //   }),
    // }),
  }),
});

export const {
  useLazyDiscoveryDaoQuery,
  useLazyDiscoveryMemberQuery,
  useCreateFavDaoMutation,
} = discoveryApi;
