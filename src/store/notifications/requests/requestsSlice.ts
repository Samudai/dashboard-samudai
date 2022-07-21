import { RootState } from 'store/store';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RequestData, UserRequestSlice } from './requestTypes';
import { fetchRequests } from './requestsAsync';

const initialState = {
  data: [],
  loading: false
} as UserRequestSlice;

export const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {
    clearRequestsData(state) {
      state.data = [];
      state.loading = false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchRequests.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchRequests.fulfilled, (state, { payload }: PayloadAction<RequestData[]>) => {
      state.data = payload;
      state.loading = false;
    });
    builder.addCase(fetchRequests.rejected, (state) => {
      state.data = [];
      state.loading = false;
    });
  },
});

export const selectNotificationRequest = (state: RootState) => state.notifications.requests;
export const { clearRequestsData } = requestsSlice.actions;
export default requestsSlice.reducer;
