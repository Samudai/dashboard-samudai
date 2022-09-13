import { Project } from '@samudai_xyz/gateway-consumer-types/dist/types';

export interface addProjectsByMemberResponse {
  data: Project;
  message: string;
  error?: string;
}

export interface getProjectByMemberIdResponse {
  data: Project[];
  message: string;
  error?: string;
}

export interface getProjectByMemberIdQRequest {
  member_id: string;
  daos: dao[];
}

interface dao {
  dao_id: string;
  roles: string[];
}
