import { configureStore } from '@reduxjs/toolkit';
import appReducer from './features/app/appSlice';
import userReducer from './features/user/userSlice';
import adminWidgetReducer from './features/adminWidget/adminWidgetSlice';
import popupReducer from './features/popup/popupSlice';
import widgetsReducer from './widgetFeatures';

export default configureStore({
  reducer: {
    app: appReducer,
    user: userReducer,
    adminWidget: adminWidgetReducer,
    popups: popupReducer,
    widgets: widgetsReducer
  },
});
