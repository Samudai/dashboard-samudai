import { MemberResponse } from '@samudai_xyz/gateway-consumer-types';

export interface LoginRequest {
  walletAddress: string;
  chainId: number;
  member: {
    did: string;
  };
}

export interface LoginResponse {
  data?: {
    data: {
      member: {
        member: MemberResponse;
      };
      jwt: string;
    };
  };
  message: string;
  error?: string;
}
