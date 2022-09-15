export interface IProviderList {
  id: number;
  name: string;
}

export interface IChainList {
  id: number;
  network: string;
  name: string;
  chain_id: number;
  type: string;
  currency: string;
}

export const providerValues = [
  { id: 1, name: 'gnosis' },
  { id: 2, name: 'parcel' },
];

export const GnosisChainValues = [
  {
    id: 9,
    network: 'EVM',
    name: 'Rinkeby',
    chain_id: 4,
    type: 'testnet',
    currency: 'RIN',
  },
  {
    id: 10,
    network: 'EVM',
    name: 'Ethereum',
    chain_id: 1,
    type: 'mainnet',
    currency: 'ETH',
  },
  {
    id: 13,
    network: 'EVM',
    name: 'Polygon',
    chain_id: 137,
    type: 'mainnet',
    currency: 'MATIC',
  },
  {
    id: 17,
    network: 'EVM',
    name: 'Goerli',
    chain_id: 5,
    type: 'testnet',
    currency: 'GOR',
  },
];
export const ParcelChainValues = [
  {
    id: 9,
    network: 'EVM',
    name: 'Rinkeby',
    chain_id: 4,
    type: 'testnet',
    currency: 'RIN',
  },
  {
    id: 10,
    network: 'EVM',
    name: 'Ethereum',
    chain_id: 1,
    type: 'mainnet',
    currency: 'ETH',
  },
];
