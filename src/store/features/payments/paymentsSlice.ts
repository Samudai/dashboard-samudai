import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { Provider } from '@samudai_xyz/gateway-consumer-types/dist/types/payment/types';
import { IChainList } from 'store/services/payments/model';
import { RootState } from 'store/store';

interface IInitialState {
    provider: Provider[];
    wallet: Provider[];
    chainList: IChainList[];
    defaultProvider?: Provider;
    safeOwners: string[];
    refetch: boolean;
}

const initialState: IInitialState = {
    provider: [],
    wallet: [],
    chainList: [],
    safeOwners: [],
    refetch: false,
};

export const paymentsSlice = createSlice({
    name: 'paymentsSlice',
    initialState,
    reducers: {
        addProvider: (state, action: PayloadAction<Provider[]>) => {
            state.provider = [];
            state.provider.push(...action.payload);
        },
        addWallet: (state, action: PayloadAction<Provider[]>) => {
            state.wallet = [];
            state.wallet.push(...action.payload);
        },
        addChainList: (state, action: PayloadAction<IChainList[]>) => {
            state.chainList.push(...action.payload);
        },
        addDefaultProvider: (state, action: PayloadAction<Provider>) => {
            state.defaultProvider = action.payload;
        },
        addSafeOwners: (state, action: PayloadAction<string[]>) => {
            state.safeOwners = action.payload;
        },
        setRefetch: (state, action: PayloadAction<boolean>) => {
            state.refetch = action.payload;
        },
    },
});

export const providerList = (state: RootState) => state.payments.provider;
export const walletList = (state: RootState) => state.payments.wallet;
export const chainList = (state: RootState) => state.payments.chainList;
export const selectDefaultProvider = (state: RootState) => state.payments.defaultProvider;
export const selectSafeOwners = (state: RootState) => state.payments.safeOwners;
export const selectRefetch = (state: RootState) => state.payments.refetch;
export const {
    addProvider,
    addWallet,
    addChainList,
    addDefaultProvider,
    addSafeOwners,
    setRefetch,
} = paymentsSlice.actions;
export default paymentsSlice.reducer;
