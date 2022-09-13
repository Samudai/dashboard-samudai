import appReducer from './features/app/slice';
import commonReducer from './features/common/slice';
import daoReducer from './features/dao/slice';
import paymentsSlice from './features/payments/paymentsSlice';
import popupReducer from './features/popup/slice';
import projectSlice from './features/projects/projectSlice';
import projectsReducer from './features/projects/slice';
import userReducer from './features/user/slice';
import { paymentsApi } from './services/payments/payments';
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
    payments: paymentsSlice,
    [projectApi.reducerPath]: projectApi.reducer,
    [paymentsApi.reducerPath]: paymentsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([projectApi.middleware, paymentsApi.middleware]),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
