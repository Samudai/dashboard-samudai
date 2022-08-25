import { ISkill } from 'types/User';

export type UserSliceState = {
  data: IUser | null;
}
export interface IUser {
  id: number;
  firstName: string;
  lastName: string;
  location: string;
  img: string;
  rating: string;
  education: string;
  langs: string[];
  about: string;
  private: boolean;
  openForJobs: boolean;
  balance: {
    [key: string]: number;
  };
  socials: {
    [key: string]: string | null;
  };
  createdAt: number;
  favorite_dao: UserDao[]
  skills: ISkill[]
  jobs: UserJob[]
  projects: UserProject[];
  tasks: UserTask[];
};
export interface UserTask {
  title: string;
  icon: string;
  files: string[];
  comments: number[];
  createdAt: number;
}
export interface UserJob {
  id: 0;
  name: string;
  bounty: number;
  experience: number;
  type: "remote";
  skills: ISkill[];
}
export interface UserProject {
  name: string;
  tasks: number;
  done: number;
  hours: number;
  members: string[];
}
export interface UserDao {
  id: string;
  img: string;
  name: string;
  verified: boolean;
}
