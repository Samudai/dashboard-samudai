import appReducer from './features/app/slice';
import commonReducer from './features/common/slice';
import daoReducer from './features/dao/slice';
import popupReducer from './features/popup/slice';
import projectSlice from './features/projects/projectSlice';
import projectsReducer from './features/projects/slice';
import userReducer from './features/user/slice';
import { projectApi } from './services/projects/totalProjects';
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
    popups: popupReducer,
    projects: projectsReducer,
    projectsSlice: projectSlice,
    dao: daoReducer,
    common: commonReducer,
    [projectApi.reducerPath]: projectApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([projectApi.middleware]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
