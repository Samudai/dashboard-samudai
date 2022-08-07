import { configureStore } from '@reduxjs/toolkit';
import appReducer from './features/app/slice';
import userReducer from './features/user/slice';
import popupReducer from './features/popup/slice';
import projectsReducer from './features/projects/slice';
import notificationsReducer from './notifications';
import daoReducer from './features/dao/slice';

const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
    popups: popupReducer,
    projects: projectsReducer,
    notifications: notificationsReducer,
    dao: daoReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;