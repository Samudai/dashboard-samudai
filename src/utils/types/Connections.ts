import { ISkill } from 'utils/types/User';
// Temporary date and types
// Need for Design
// Will remove in future
export interface IConnection {
  id: string;
  avatar: string;
  name: string;
  skills: ISkill[];
  projects: number;
  bounty: number;
}

export interface IConnectList {
  connected: IConnection[];
  requests: IConnection[];
}
