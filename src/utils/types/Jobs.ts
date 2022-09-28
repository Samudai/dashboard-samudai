import { IUser } from 'utils/types/User';
import '@samudai_xyz/gateway-consumer-types'
import { IProject } from './Project';
export interface Opportunity {
  job_id: string;
  dao_id?: string;
  type: JobType;
  title: string;
  description: string;
  created_by: IUser;
  visibility: JobVisibility;
  status: JobStatus;
  req_people_count: number;
  start_date: string;
  end_date: string;
  project_id?: string;
  task_id?: string;
  github?: string;
  poc_member_id?: string;
  questions: JobQuestion[];
  captain: boolean;
  skills: string[];
  tags: string[];
  updated_at?: string;
  created_at?: string;
  payout_amount: number;
  payout_currency: string;
  // New
  winners_amount?: number;
  associated_project?: IProject;
  department: string;
  experience: number; // Month count
  open_to: JobRole[];
  contacts: IUser[];
  format: JobFormat;
}

export interface JobQuestion {
  question_id: string;
  job_id: string;
  title: string;
  created_at: string;
}  

export enum JobFormat {
  FULL_TIME = 'Full Time',
  REMOTE = 'Remote',
  FREELANCE = 'Freelance'
}

export enum JobStatus {
  OPEN = "open",
  CLOSED = "closed",
  DRAFT = "draft"
}

export enum JobType {
  PROJECT = "project",
  TASK = "task",
  BOUNTY = "bounty"
}

export enum JobVisibility {
  PUBLIC = "public",
  PRIVATE = "private"
}

export enum JobRole {
  DAOs = "DAOs",
  DAO_MEMBERS = "DAO Members",
  CAPTAINS = "Captains",
  CONTRIBUTORS = "Contributors"
};

export interface JobFilter {
  all: boolean;
  role: string[];
  bounty: {
    min: number;
    max: number;
  };
}