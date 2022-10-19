import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { Project } from '@samudai_xyz/gateway-consumer-types';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import { IProject } from 'utils/types/Project';
import { RootState } from 'store/store';
import { io, Socket } from 'socket.io-client';

const initialState: ProjectResponse[] = [] as ProjectResponse[];

let socket = {} as Socket

export const socketSlice = createSlice({
  name: 'socketSlice',
  initialState,
  reducers: {
    connect: (state, action: PayloadAction<string>) => {
      socket = io(`${process.env.REACT_APP_NOTIFICATIONS_URL}`, {
        autoConnect: true,
      });
      socket.auth = { memberId: action.payload};
      socket.connect()
    },
  },
});

export const projectsList = (state: RootState) => state.projects;

export const { connect } = socketSlice.actions;

export default socketSlice.reducer;
