import { SkillData } from 'data/skills/types';

export enum SignUpModals {
  ConnectWallet,
  StartAs,
  ConnectApps,
  ProfileSetup,
  Complete
};

export interface SignUpState {
  img: File | string | null;
  nickname: string;
  biography: string;
  skills: SkillData[],
  twitter: string;
  behance: string;
  dribbble: string;
  mirror: string;
}

export interface SignUpStateGetSet {
  state: SignUpState;
  setState: React.Dispatch<React.SetStateAction<SignUpState>>;
}