import { getMemberByIdResponse } from '../../services/userProfile/model';
import { AccessEnums, Connection, Member } from '@samudai_xyz/gateway-consumer-types';
import { WebNotification } from '@samudai_xyz/gateway-consumer-types';
import { ethers } from 'ethers';
import { StringLiteral } from 'typescript';
import { member } from 'store/services/userProfile/model';

export interface CommonSliceState {
  activeDao: string;
  projectDao: string;
  activeDaoName: string;
  provider: ethers.providers.Web3Provider | null;
  wallet: ethers.Wallet | null;
  socket: any | null;
  pushSDKSocket: any | null;
  account: string | null;
  jwt: string;
  roles: string[];
  profilePicture: string;
  gcal: boolean;
  notion: boolean;
  snapshot: boolean;
  gnosis: boolean;
  dropdown: any;
  notionProject: {
    department: string;
    name: string;
    database_id: string;
  };
  access: AccessEnums.AccessType | null;
  projectid: string;
  taskid: string;
  token_gating: boolean;
  token_val: string;
  userName: string;
  member: {
    data: any | null;
    connections: {
      connections: Connection[];
      total: number;
    };
  } | null;
  showSettings: boolean;
  streamId: string | null;
  guildId: string | null;
  url: string | null;
  discordLoader: null | boolean;
  web3ModalProvider: any;
  daoid: string;
  eventPopUp: boolean;
  createEvent: boolean;
  reviewsData: WebNotification[];
  paymentsData: WebNotification[];
  twitterdata: {
    connected: boolean;
    value: string;
  };
  pinnedProjects: string[];
  accessList: {
    [key: string]: AccessEnums.AccessType;
  };
  tokenCurrency: number | null;
  pgpDecryptedPvtKey: string | null;
}

export const initialState: CommonSliceState = {
  activeDao: '',
  activeDaoName: '',
  projectDao: '',
  provider: null,
  wallet: null,
  socket: null,
  pushSDKSocket: null,
  account: null,
  jwt: '',
  roles: [],
  profilePicture: '',
  gcal: false,
  notion: false,
  snapshot: false,
  gnosis: false,
  dropdown: [],
  notionProject: {
    department: '',
    name: '',
    database_id: '',
  },
  access: null,
  projectid: '',
  taskid: '',
  member: {
    data: null,
    connections: {
      connections: [],
      total: 0,
    },
  },
  token_gating: false,
  token_val: '',
  userName: '',
  showSettings: false,
  streamId: null,
  guildId: null,
  url: null,
  discordLoader: null,
  web3ModalProvider: null,
  daoid: '',
  eventPopUp: false,
  createEvent: false,
  reviewsData: [] as WebNotification[],
  paymentsData: [] as WebNotification[],
  twitterdata: {
    connected: false,
    value: '',
  },
  pinnedProjects: [],
  accessList: {},
  tokenCurrency: null,
  pgpDecryptedPvtKey: null,
};