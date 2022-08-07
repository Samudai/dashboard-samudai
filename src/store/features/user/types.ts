export interface UserSliceState {
  data: UserData | null;
  stack: UserStack | null;
  projects: UserProject[];
  tasks: UserTask[];
  jobs: UserJob[];
  daos: UserDao[];
}
export interface UserData {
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
    [key: string]: string;
  };
  createdAt: number;
}
export interface UserStack {
  skills: UserSkill[];
  tech: UserSkill[];
}
export interface UserSkill {
  id: number;
  name: string;
  icon: string;
}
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
  stack: {
    [K in keyof UserStack]: UserStack[K];
  }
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
