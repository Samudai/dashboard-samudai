import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { NotificationContent } from '@samudai_xyz/gateway-consumer-types';
import store from 'store/store';
import { notificationResponse } from './model';

const jwt = localStorage.getItem('jwt');

export const notificationsApi = createApi({
  reducerPath: 'notificationsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_NOTIFICATIONS_URL,
  }),
  endpoints: (builder) => ({
    fetchNotifications: builder.query<notificationResponse, string>({
      query: (memberId) => `/notification/get/${memberId}`,
    }),
  }),
});

export const { useLazyFetchNotificationsQuery } = notificationsApi;
