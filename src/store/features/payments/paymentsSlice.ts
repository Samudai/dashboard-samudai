import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import { ProviderType } from '@samudai_xyz/gateway-consumer-types/dist/types/payment/enums';
import { Provider } from '@samudai_xyz/gateway-consumer-types/dist/types/payment/types';
import { IChainList } from 'store/services/payments/model';
import { RootState } from 'store/store';

interface IInitialState {
  provider: Provider[];
  wallet: Provider[];
  chainList: IChainList[];
}

const initialState: IInitialState = {
  provider: [],
  wallet: [],
  chainList: [],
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
  },
});

export const providerList = (state: RootState) => state.payments.provider;
export const walletList = (state: RootState) => state.payments.wallet;
export const chainList = (state: RootState) => state.payments.chainList;
export const { addProvider, addWallet, addChainList } = paymentsSlice.actions;
export default paymentsSlice.reducer;
