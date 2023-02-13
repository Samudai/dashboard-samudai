import dayjs, { Dayjs } from "dayjs";
import { JobRole } from "utils/types/Jobs";
import { ISkill, IUser } from "utils/types/User";

export interface IQuestion {
  id: string;
  question: string;
}

export type IJobTask = {
  id: string;
  title: string;
  description: string;
  skills: ISkill[];
}

export interface CreateJobData {
  title: string;
  description: string;
  department: string;
  captain: boolean;
  payoutAmount: number;
  payoutCurrency: string;
  winners: number;
  minPeople: number;
  startDate: Dayjs;
  endDate: Dayjs;
  github: string;
  contacts: IUser[];
  attachments: File[];
  openTo: JobRole[];
  skills: string[];
  tags: string[];
  tasks: IJobTask[];
  questions: IQuestion[];
  associatedTo: string;
}

export function getDefaultCreateData(): CreateJobData {
  return {
    title: '',
    description: '',
    department: '',
    captain: false,
    payoutAmount: 0,
    payoutCurrency: 'USDT',
    minPeople: 1,
    startDate: dayjs(),
    endDate: dayjs().add(1, 'd'),
    github: '',
    contacts: [],
    attachments: [],
    openTo: [],
    skills: [],
    tags: [],
    questions: [],
    tasks: [],
    winners: 0,
    associatedTo: ''
  }
};