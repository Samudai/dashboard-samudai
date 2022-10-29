import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  DiscoveryDaoResp,
  DiscoveryMemberResp,
  FavDAOReq,
  FavouriteDaoRes,
} from './model';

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
  endpoints: (builder) => ({
    discoveryDao: builder.query<DiscoveryDaoResp, string>({
      query: (value) => `/api/discovery/dao?${value}`,
    }),
    discoveryMember: builder.query<DiscoveryMemberResp, string>({
      query: (value) => `/api/discovery/member?${value}`,
    }),
    getFavDaos: builder.query<FavouriteDaoRes, string>({
      query: (memberId) => `/api/dao/favourites/get/${memberId}`,
    }),
    // removeFavDao: builder.query<any, string>({
    //   query: (daoId) => `/api/dao/favourites/delete/${daoId}`,
    // }),
    createFavDao: builder.mutation<any, FavDAOReq>({
      query: (body) => ({
        url: `/api/dao/favourites/create`,
        method: 'POST',
        body,
      }),
    }),
    removeFavDao: builder.mutation<any, string>({
      query: (favouriteId) => ({
        url: `/api/dao/favourites/delete/${favouriteId}`,
        method: 'DELETE',
      }),
    }),
  }),
});

export const {
  useLazyDiscoveryDaoQuery,
  useLazyDiscoveryMemberQuery,
  useCreateFavDaoMutation,
  useLazyGetFavDaosQuery,
  useRemoveFavDaoMutation,
} = discoveryApi;
