import {
    AccessEnums,
    DAOEnums,
    DAOView,
    SubdomainInfo,
    TeamMember,
} from '@samudai_xyz/gateway-consumer-types';
import { DAOItems } from '@samudai_xyz/gateway-consumer-types/dist/types/activity/enums';

export interface getDaoResponse {
    message: string;
    data?: daoData[];
    error?: string;
}

export interface getSingleDaoResponse {
    message: string;
    data?: { dao: DAOView };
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
    dao_type: DAOEnums.DAOType;
    access: AccessEnums.AccessType[];
    created_at: string;
    updated_at?: string;
    snapshot: string;
}

export interface inviteDaoResponse {
    message: string;
    data?: {
        dao_invite: string;
    };
    error?: string;
}

export interface addDaoResponse {
    message: string;
    data?: {
        dao_id: string;
    };
    error?: string;
}

export interface getDaoMembersResponse {
    message: string;
    data?: TeamMember[];
    error?: string;
}

export interface getDaoProgressResponse {
    message: string;
    data?: {
        items: {
            [key in DAOItems]: boolean;
        };
    };
    error?: string;
}

export interface checkSubdomainDaoResponse {
    message: string;
    data?: {
        exists: boolean;
    };
    error?: string;
}

export interface fetchSubdomainInfoResponse {
    message: string;
    data?: { data: SubdomainInfo };
    error?: string;
}
