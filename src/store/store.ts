import appReducer from './features/app/slice';
import commonReducer from './features/common/slice';
import daoReducer from './features/dao/slice';
import notificationReducer from './features/notifications/slice';
import paymentsSlice from './features/payments/paymentsSlice';
import popupReducer from './features/popup/slice';
import projectSlice from './features/projects/projectSlice';
import projectsReducer from './features/projects/slice';
import userReducer from './features/user/slice';
import { daoApi } from './services/Dao/dao';
import { dashboardApi } from './services/Dashboard/dashboard';
import { paymentsApi } from './services/payments/payments';
import { tasksApi } from './services/projects/tasks';
import { userClansProfileApi } from './services/userProfile/clans';
import { userProfileApi } from './services/userProfile/userProfile';
import { socketMiddleware } from 'store/features/socketNotifications/reducer';
import { configureStore } from '@reduxjs/toolkit';
import { logger } from 'redux-logger';
import SocketClient from 'store/features/socketNotifications/SocketClient';
import { discussionApi } from 'store/services/Discussion/discussion';
import { loginApi } from 'store/services/Login/login';
import { settingsApi } from 'store/services/Settings/settings';
import { projectApi } from 'store/services/projects/totalProjects';

export const socket = new SocketClient();

require('dotenv').config();

const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
    popups: popupReducer,
    projects: projectsReducer,
    projectsSlice: projectSlice,
    dao: daoReducer,
    commonReducer: commonReducer,
    payments: paymentsSlice,
    notifications: notificationReducer,
    [projectApi.reducerPath]: projectApi.reducer,
    [paymentsApi.reducerPath]: paymentsApi.reducer,
    [loginApi.reducerPath]: loginApi.reducer,
    [userProfileApi.reducerPath]: userProfileApi.reducer,
    [userClansProfileApi.reducerPath]: userClansProfileApi.reducer,
    [daoApi.reducerPath]: daoApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
    [settingsApi.reducerPath]: settingsApi.reducer,
    [discussionApi.reducerPath]: discussionApi.reducer,
    [tasksApi.reducerPath]: tasksApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      // logger,
      socketMiddleware(socket),
      projectApi.middleware,
      paymentsApi.middleware,
      loginApi.middleware,
      userProfileApi.middleware,
      userClansProfileApi.middleware,
      daoApi.middleware,
      dashboardApi.middleware,
      settingsApi.middleware,
      discussionApi.middleware,
      tasksApi.middleware,
    ]),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
