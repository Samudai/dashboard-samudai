import { RootState } from 'store/store';
import { createSlice } from '@reduxjs/toolkit';
import { notificationReducers } from './reducers';
import { notificationsState } from './state';

export const notificationSlice = createSlice({
  name: 'notifications',
  reducers: notificationReducers,
  initialState: notificationsState,
});

export const selectNotifications = (state: RootState) => state.notifications.data;

export const {
  notificationPush,
  notificationRemove,
  notificationRemoveAll,
} = notificationSlice.actions;

export default notificationSlice.reducer;
