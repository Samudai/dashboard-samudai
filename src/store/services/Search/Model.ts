import { DAO, Member } from '@samudai_xyz/gateway-consumer-types';

export interface searchMemberRes {
  message: string;
  data?: Member[];
  error?: string;
}

export interface searchDAOReq {
  message: string;
  data?: DAO[];
  error?: string;
}

export interface searchRes {
  message: string;
  error?: any;
  data?: searchVal[];
}

export interface searchVal {
  type: string;
  name: string;
  id: string;
  profile_picture: string;
  username: string;
}

export interface searchMemberforDao {
  message: string;
  data?: IMember[];
  error?: string;
}

interface IMember {
  member_id: string;
  profile_picture: string | null;
  username: string;
  name: string;
}
