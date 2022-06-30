import { configureStore, combineReducers } from '@reduxjs/toolkit';
import appReducer from './features/app/appSlice';
import projectReducer from './features/project/projectSlice';
import userReducer from './features/user/userSlice';
import adminWidgetReducer from './features/adminWidget/adminWidgetSlice';
import popupReducer from './features/popup/popupSlice';
import testReducer from './testSlice';

export default configureStore({
  reducer: {
    app: appReducer,
    projects: projectReducer,
    user: userReducer,
    adminWidget: adminWidgetReducer,
    popups: popupReducer,
    widgets: combineReducers({
      test: testReducer,
    }),
  },
});
