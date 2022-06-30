import { combineReducers } from '@reduxjs/toolkit';
import projectReducer from './projects/projectSlice';
import types from './types';

export default combineReducers({
  [types.adminChart]: null,
  [types.calendar]: null,
  [types.recentProposals]: null,
  [types.blogs]: null,
  [types.projects]: projectReducer,
  [types.contributorProfiles]: null,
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