import dayjs, { Dayjs } from "dayjs";
import { JobRole } from "utils/types/Jobs";
import { IUser } from "utils/types/User";

export interface CreateJobData {
  title: string;
  description: string;
  department: string;
  captain: boolean;
  payoutAmount: number;
  payoutCurrency: string;
  minPeople: number;
  startDate: Dayjs;
  endDate: Dayjs;
  github: '';
  contacts: IUser[];
  attachments: File[];
  openTo: JobRole[];
  skills: string[];
  tags: string[];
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
    associatedTo: ''
  }
};