import { configureStore } from '@reduxjs/toolkit';
import appReducer from './features/app/appSlice';
import userReducer from './features/user/userSlice';
import adminLayoutReducer from './features/adminLayout/adminLayout';
import popupReducer from './features/popup/popupSlice';
import projectsReducer from './features/projects/projectsSlice';
import notificationsReducer from './notifications';

const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
    adminLayout: adminLayoutReducer,
    popups: popupReducer,
    projects: projectsReducer,
    notifications: notificationsReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;