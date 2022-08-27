export interface IUser {
  id: string;
  first_name: string;
  last_name: string;
  location: string;
  avatar: string;
  rating: string;
  education: string;
  languages: string[];
  about: string | null;
  private: boolean;
  open_for_jobs: boolean;
  balance: {
    btc: number;
  }
  socials: {
    discord: string | null;
    linkedIn: string | null;
    github: string | null;
    behance: string | null;
    dribbble: string | null;
  }
  skills: ISkill[];
  updated_at: string;
  created_at: string;
}
export interface ISkill {
  id: number;
  name: string;
  icon: string | null;
}