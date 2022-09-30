import { TokenGateFormData } from './types';

export function getDefaultTokenGateForm(): TokenGateFormData {
  return {
    tokenGatting: false,
    chain: null,
    tokenType: null,
    contractAddress: '',
    minValue: 0,
  };
}
