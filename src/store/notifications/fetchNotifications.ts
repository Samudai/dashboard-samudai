import { dispatchType } from '@hooks/useStore';
import { fetchTransactions } from "./transactions/transactionsAsync";
import { fetchRequests } from "./requests/requestsAsync";

export const fetchNotifications = (dispatch: dispatchType) => {
  dispatch(fetchRequests());
  dispatch(fetchTransactions());
};