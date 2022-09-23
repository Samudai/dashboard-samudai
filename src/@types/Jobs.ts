import { IUser } from 'types/User';

export interface Oppurtunity {
  job_id: string;
  title: string;
  project_id?: string;
  task_id?: string;
  description: string;
  department: string;
  req_people_count: number;
  start_date: string;
  end_date: string;
  github: string;
  tags: string[];
  skills: string[];
  payout_amount: number;
  payout_currency: string;
  captain: boolean;
  open_to: JobRole[];
  type: JobType;
  contacts: IUser[];
  questions: JobQuestion[];
  visibility: JobVisibility;
  status: JobStatus;
  created_by: IUser;
  updated_at: string;
  created_at: string;
}

export interface JobQuestion {
  question_id: string;
  job_id: string;
  title: string;
  created_at: string;
}  

export enum JobStatus {
  OPEN = "open",
  CLOSED = "closed",
  DRAFT = "draft"
}

export enum JobType {
  PROJECT = "Project",
  TASK = "Task"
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