import { combineReducers } from '@reduxjs/toolkit';
import types from './types';
import calendarReducer from './calendar/calendarSlice';
import proposalsReducer from './proposals/proposalsSlice';
import blogsReducer from './blogs/blogsSlice';
import chartReducer from './chart/chartSlice';
import contrProfilesReducer from './contributorProfiles/contrProfilesSlice';
import projectReducer from './projects/projectSlice';

export default combineReducers({
  [types.adminChart]: chartReducer,
  [types.calendar]: calendarReducer,
  [types.recentProposals]: proposalsReducer,
  [types.blogs]: blogsReducer,
  [types.projects]: projectReducer,
  [types.contributorProfiles]: contrProfilesReducer,
  [types.reviews]: null,
  [types.expectedEvents]: null,
  [types.recentActivity]: null,
  [types.twitter]: null,
  [types.mounthlyPlan]: null,
  [types.totalBalance]: null,
  [types.tokens]: null,
  [types.recentTransactions]: null,
  [types.portfolio]: null,
  [types.notificationCenter]: null,
  [types.discussions]: null,
});