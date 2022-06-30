import { combineReducers } from '@reduxjs/toolkit';
import types from './types';
import calendarReducer from './calendar/calendarSlice';
import proposalsReducer from './proposals/proposalsSlice';
import blogsReducer from './blogs/blogsSlice';
import chartReducer from './chart/chartSlice';
import contrProfilesReducer from './contributorProfiles/contrProfilesSlice';
import projectReducer from './projects/projectSlice';
import reviewsReducer from './reviews/reviewsSlice';
import activityReducer from './activity/activitySlice';
import twitterReducer from './twitter/twitterSlice';
import eventsReducer from './expectedEvents/expectedEventsSlice';
import balanceReducer from './balance/balanceSlice';
import tokensReducer from './tokens/tokensSlice';
import transactionsReducer from './transactions/transactionsSlice';
import requestsReducer from './requests/requestsSlice';
import discussionsReducer from './discussions/discussionsSlice';

export default combineReducers({
  [types.adminChart]: chartReducer,
  [types.calendar]: calendarReducer,
  [types.recentProposals]: proposalsReducer,
  [types.blogs]: blogsReducer,
  [types.projects]: projectReducer,
  [types.contributorProfiles]: contrProfilesReducer,
  [types.reviews]: reviewsReducer ,
  [types.recentActivity]: activityReducer,
  [types.expectedEvents]: eventsReducer,
  [types.twitter]: twitterReducer,
  [types.totalBalance]: balanceReducer,
  [types.tokens]: tokensReducer,
  [types.recentTransactions]: transactionsReducer,
  [types.portfolio]: null,
  [types.requests]: requestsReducer,
  [types.discussions]: discussionsReducer,
});