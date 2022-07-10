import { combineReducers } from '@reduxjs/toolkit';
import requestsReducer from './requests/requestsSlice';
import transactionsReducer from './transactions/transactionsSlice';

export default combineReducers({
  requests: requestsReducer,
  transactions: transactionsReducer,
});