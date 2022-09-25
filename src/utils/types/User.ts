export interface IUser {
  id: string;
  link: string;
  fullname: string;
  location: string;
  avatar: string;
  rating: UserRating;
  profession: string;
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
  role: Roles;
}

export enum Roles {
  ADMIN = "DAO Admin",
  CAPTAIN = "DAO Captain",
  CONTRIBUTOR = "Contributor",
}

export enum UserRating {
  A = "A+",
  B = "B+",
  C = "C+",
}
export interface ISkill {
  id: number | string;
  name: string;
  icon: string | null;
}