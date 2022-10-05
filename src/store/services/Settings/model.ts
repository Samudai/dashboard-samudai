import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';

export interface getRolesResponse {
  message: string;
  data: { roles: roles[] };
}

export interface roles {
  dao_id: string;
  role_id: string;
  name: string;
  discord_role_id: string;
  created_at: string;
  updated_at: string;
}

export interface createAccessRequest {
  main: {
    access: {
      dao_id: string;
      access: AccessEnums.AccessType;
      members: string[];
      roles: string[];
    };
  };
  daoId: string;
}

export interface getAccessResponse {
  message: string;
  data?: {
    id: string;
    dao_id: string;
    access: AccessEnums.AccessType;
    members: string[];
    roles: string[];
    created_at: string;
    updated_at: string;
  }[];
  error?: string;
}
