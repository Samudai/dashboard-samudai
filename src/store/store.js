import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./features/app/appSlice";
import projectReducer from "./features/project/projectSlice";
import userReducer from './features/user/userSlice';
import widgetReducer from './features/widget/widgetSlice';
import popupReducer from './features/popup/popupSlice';

export default configureStore({
  reducer: {
    app: appReducer,
    projects: projectReducer,
    user: userReducer,
    widgets: widgetReducer,
    popups: popupReducer
  }
});