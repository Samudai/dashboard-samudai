import appReducer from './features/app/slice';
import commonReducer from './features/common/slice';
import daoReducer from './features/dao/slice';
import popupReducer from './features/popup/slice';
import projectsReducer from './features/projects/slice';
import userReducer from './features/user/slice';
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
    popups: popupReducer,
    projects: projectsReducer,
    dao: daoReducer,
    common: commonReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
