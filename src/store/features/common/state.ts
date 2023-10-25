import { AccessEnums, MemberResponse } from '@samudai_xyz/gateway-consumer-types';
import { WebNotification } from '@samudai_xyz/gateway-consumer-types';
import {
    ContributorItems,
    DAOItems,
} from '@samudai_xyz/gateway-consumer-types/dist/types/activity/enums';
import { ethers } from 'ethers';
import { DAOType } from 'root/mockup/daos';

export interface CommonSliceState {
    activeDao: string;
    projectDao: string;
    activeDaoName: string;
    daoList: DAOType[];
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
    access: AccessEnums.AccessType[];
    projectid: string;
    taskid: string;
    token_gating: boolean;
    token_val: string;
    userName: string;
    member: {
        data: any | null;
        connections: {
            connections: MemberResponse[];
            total?: number;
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
        [key: string]: AccessEnums.AccessType[];
    };
    tokenCurrency: number | null;
    daoProgress: { [key in DAOItems]: boolean };
    contributorProgress: { [key in ContributorItems]: boolean };
    daoSubdomainClaimed: boolean;
    memberSubdomainClaimed: boolean;
    loginModal: boolean;
}

export const initialState: CommonSliceState = {
    activeDao: '',
    activeDaoName: '',
    daoList: [],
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
    access: [],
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
    daoProgress: {
        complete_profile: false,
        explore_dashboard: false,
        invite_members: false,
        start_new_project: false,
        post_a_job: false,
        collaboration_pass_claim: false,
    },
    contributorProgress: {
        complete_profile: false,
        invite_members: false,
        connect_with_contributors: false,
        apply_for_job: false,
        nft_claim: false,
    },
    daoSubdomainClaimed: true,
    memberSubdomainClaimed: true,
    loginModal: false,
};
