import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./features/app/appSlice";
import projectReducer from "./features/project/projectSlice";
import userReducer from './features/user/userSlice';

export default configureStore({
  reducer: {
    app: appReducer,
    projects: projectReducer,
    user: userReducer
  }
});