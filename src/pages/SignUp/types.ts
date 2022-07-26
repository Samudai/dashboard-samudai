import { SkillData } from 'data/skills';

export enum SignUpModals {
  ConnectWallet,
  StartAs,
  ConnectApps,
  ProfileSetup,
  Complete,
  Jobs
};

export interface SignUpState {
  img: File | string | null;
  nickname: string;
  biography: string;
  skills: SkillData[],
  twitter: string;
  behance: string;
  dribbble: string;
  unknown: string;
}

export interface SignUpStateGetSet {
  state: SignUpState;
  setState: React.Dispatch<React.SetStateAction<SignUpState>>;
}