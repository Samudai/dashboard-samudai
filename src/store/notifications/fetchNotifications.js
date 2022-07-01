import { fetchTransactions } from "./transactions/transactionsAsync";
import { fetchRequests } from "./requests/requestsAsync";

export const fetchNotifications = (dispatch) => {
  dispatch(fetchRequests());
  dispatch(fetchTransactions());
};