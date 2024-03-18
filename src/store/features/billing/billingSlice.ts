import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'store/store';
import { Subscription } from '@samudai_xyz/gateway-consumer-types';
import { usedLimitCount } from 'store/services/Billing/model';

interface IInitialState {
    billingUrl?: string;
    usedLimitCount?: usedLimitCount;
    currSubscription?: Subscription;
    currBillingDao?: string;
    currDaoSubscriptionCount?: number;
}

const initialState: IInitialState = {};

export const billingSlice = createSlice({
    name: 'billingSlice',
    initialState,
    reducers: {
        addBillingUrl: (state, action: PayloadAction<string>) => {
            state.billingUrl = action.payload;
        },
        addCurrSubscription: (state, action: PayloadAction<Subscription>) => {
            state.currSubscription = action.payload;
        },
        addUsedLimitCount: (state, action: PayloadAction<usedLimitCount>) => {
            state.usedLimitCount = action.payload;
        },
        updateCurrBillingDao: (state, action: PayloadAction<string>) => {
            state.currBillingDao = action.payload;
        },
        updateCurrentDaoSubscriptionCount: (state, action: PayloadAction<number>) => {
            state.currDaoSubscriptionCount = action.payload;
        },
    },
});

export const selectBillingUrl = (state: RootState) => state.billing.billingUrl;
export const selectUsedLimitCount = (state: RootState) => state.billing.usedLimitCount;
export const selectCurrSubscription = (state: RootState) => state.billing.currSubscription;
export const selectCurrBillingDao = (state: RootState) => state.billing.currBillingDao;
export const selectCurrDaoSubscriptionCount = (state: RootState) =>
    state.billing.currDaoSubscriptionCount;

export const {
    addBillingUrl,
    addUsedLimitCount,
    addCurrSubscription,
    updateCurrBillingDao,
    updateCurrentDaoSubscriptionCount,
} = billingSlice.actions;
export default billingSlice.reducer;
