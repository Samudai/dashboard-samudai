import { AccessEnums, Member } from '@samudai_xyz/gateway-consumer-types/';

export interface getDaoResponse {
  message: string;
  data?: daoData[];
  error?: string;
}

export interface getDaoMembersResponse {
  message: string;
  data?: { members: Member[] };
  error?: string;
}

export interface getSingleDaoResponse {
  message: string;
  data?: { dao: daoData };
  error?: string;
}

export interface daoData {
  member_id: string;
  dao_id: string;
  name: string;
  guild_id: string;
  onboarding: boolean;
  about?: string;
  profile_picture?: string;
  owner_id?: string;
  roles: {
    dao_id: string;
    role_id: string;
    name: string;
    discord_role_id: string;
  }[];
  token_gating: boolean;
  access: AccessEnums.AccessType;
  created_at: string;
  updated_at?: string;
  snapshot: string;
}
