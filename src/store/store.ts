import { configureStore } from '@reduxjs/toolkit';
import appReducer from './features/app/appSlice';
import userReducer from './features/user/userSlice';
import adminWidgetReducer from './features/adminWidget/adminWidgetSlice';
import popupReducer from './features/popup/popupSlice';
import projectsReducer from './features/projects/projectsSlice';
import notificationsReducer from './notifications';

const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
    adminWidget: adminWidgetReducer,
    popups: popupReducer,
    projects: projectsReducer,
    notifications: notificationsReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;