import { configureStore } from '@reduxjs/toolkit';
import appReducer from './features/app/appSlice';
import userReducer from './features/user/userSlice';
import popupReducer from './features/popup/popupSlice';
import projectsReducer from './features/projects/projectsSlice';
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