import types from './types';

export const getChartState = (state) => {
  return state.widgets[types.adminChart];
};

export const getCalendarState = (state) => {
  return state.widgets[types.calendar];
};

export const getProjectsState = (state) => {
  return state.widgets[types.projects];
};

export const getProposalsState = (state) => {
  return state.widgets[types.recentProposals];
};

export const getBlogsState = (state) => {
  return state.widgets[types.blogs];
};

export const getContrProfilesState = (state) => {
  return state.widgets[types.contributorProfiles];
};

export const getReviewsState = (state) => {
  return state.widgets[types.reviews];
};

export const getActivityState = (state) => {
  return state.widgets[types.recentActivity];
};

export const getTwitterState = (state) => {
  return state.widgets[types.twitter];
};

export const getEventsState = (state) => {
  return state.widgets[types.expectedEvents];
};

export const getBalanceState = (state) => {
  return state.widgets[types.totalBalance];
};

export const getTokensState = (state) => {
  return state.widgets[types.tokens];
};

export const getTransactionsState = (state) => {
  return state.widgets[types.recentTransactions];
};

export const getPortfolioState = (state) => {
  return state.widgets[types.portfolio];
};

export const getRequestsState = (state) => {
  return state.widgets[types.requests];
};

export const getDiscussionsState = (state) => {
  return state.widgets[types.discussions];
};
