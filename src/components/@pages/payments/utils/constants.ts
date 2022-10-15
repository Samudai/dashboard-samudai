export interface IProviderList {
  id: number;
  name: string;
  chain_id?: number;
}
export const providerValues = [
  { id: 0, name: 'Please Select Provider', value: '' },
  { id: 1, name: 'gnosis', value: 'gnosis' },
  { id: 2, name: 'parcel', value: 'parcel' },
  { id: 3, name: 'wallet', value: 'wallet' },
];
