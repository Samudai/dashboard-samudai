import types from "./types"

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