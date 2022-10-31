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
    isOnboarded: boolean;
    onboardingIntegration: any[];
    member_type: 'admin' | 'contributor' | null;
    goTo?: {
      step: number;
      name: string;
    };
    member: MemberResponse;
    jwt: string;
    discord_bot?: string;
  };
  message: string;
  error?: string;
}

export interface githubUserRequest {
  member_id: string;
  code: string;
  redirectUri: string;
}
export interface githubOrgRequest {
  dao_id: string;
  code: string;
  redirectUri: string;
  installation_id: number;
  setup_action: string;
  state: string;
}

export interface discordRequest {
  discord: {
    discord_user_id: string;
    username: string;
    avatar: string;
    discriminator: string;
    public_flags: number;
    flags: number;
    banner: null | string;
    banner_color: null | string;
    accent_color: null | number;
    locale: string;
    mfa_enabled: boolean;
    email: string;
    verified: boolean;
  };
  memberId: string;
}

export interface uploadProfilePicRequest {
  file: File | string | null;
  memberId: string;
  typeOfProfilePicture: 0 | 1;
  nftProfileLink: string;
}

export interface onboardingUpdateRequest {
  member: member;
  socials?: social[];
  onBoarding: onboarding;
}

export interface onBoardingUpdateResponse {
  message: string;
  error?: string;
  data?: { member: member; socials: social[]; onBoarding: onboarding };
}
interface social {
  member_id: string;
  type: string;
  url: string;
}

interface member {
  member_id: string;
  username: string;
  did: string;
  open_for_opportunity: boolean;
  captain: boolean;
  profile_picture: string;

  name: string;
  email: string;
  about?: string;
  skills?: string[];
}

interface onboarding {
  member_id: string;
  admin: boolean;
  contributor: boolean;
  type_of_work?: [];
}

export interface getLatestDaoForMemberResponse {
  data: null | string;
  message: string;
}

export interface departmentRequest {
  daoId: string;
  departments: string[];
}

export interface typeOfMemberReq {
  memberId: string;
  stepId: 'type_of_member';
  value: {
    user: 'admin' | 'contributor';
  };
}

export interface AppsSendReq {
  memberId: string;
  stepId: 'INTEGRATIONS';
  value: any;
}
