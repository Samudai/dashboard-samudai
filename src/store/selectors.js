export const addWidgetSelector = (state) => {
  let widgets = state.adminWidget.items;
  let { isAddWidget } = state.popups;
  return { widgets, isAddWidget };
};

export const getUserState = (state) => {
  return state.user;
}

export const getTransactionsState = (state) => {
  return state.notifications.transactions;
};

export const getRequestsState = (state) => {
  return state.notifications.requests;
};
