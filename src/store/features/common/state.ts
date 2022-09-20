import { ethers } from 'ethers';

export interface CommonSliceState {
  activeDao: string;
  provider: ethers.providers.Web3Provider | null;
  account: string | null;
  jwt: string;
}

export const initialState: CommonSliceState = {
  activeDao: '',
  provider: null,
  account: null,
  jwt: '',
};
