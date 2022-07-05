export const adminWidgetSelector = (state) => {
  return state.adminWidget;
};

export const popupSelector = (state) => {
  return state.popups;
}

export const getUserState = (state) => {
  return state.user;
}

export const getProjectsState = (state) => {
  return state.projects;
};

export const getTransactionsState = (state) => {
  return state.notifications.transactions;
};

export const getRequestsState = (state) => {
  return state.notifications.requests;
};
