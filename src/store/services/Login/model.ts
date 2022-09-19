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
    member: MemberResponse;
    jwt: string;
  };
  message: string;
  error?: string;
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

  name: string;
  email: string;
  about?: string;
  skills?: string[];
  profile_picture?: string;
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
