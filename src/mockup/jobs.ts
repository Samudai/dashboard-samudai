import { Opportunity } from '@samudai_xyz/gateway-consumer-types/dist/types';
import {
  JobStatus,
  JobType,
  Visibility,
} from '@samudai_xyz/gateway-consumer-types/dist/types/jobs/enums';
import dayjs from 'dayjs';
import { getRandomArrayElement, getRandomInt } from './utils';

export const mockup_jobs: Opportunity[] = Array.from({ length: 20 }).map((_, id) => ({
  dao_id: '',
  job_id: '',
  type: getRandomArrayElement(Object.values(JobType)),
  title: getRandomArrayElement([
    'Product Designer',
    'Front-End Dev',
    'Back-End Dev',
    'Scientist',
    'Animator',
  ]),
  description:
    'I live in any area that drives experience — whether it’s initial exploration, critically refining user flows and functionality, or polishing the visuals. I help businesses develop their product and iterate quickly to deliver meaningful, successful results.',

  visibility: getRandomArrayElement(Object.values(Visibility)),
  status: getRandomArrayElement(Object.values(JobStatus)),
  req_people_count: getRandomInt(1, 30),
  start_date: `2022-${dayjs().format('MMM')}-${getRandomInt(1, 15)}`,
  end_date: `2022-${dayjs().format('MMM')}-${getRandomInt(16, 30)}`,
  project_id: '',
  task_id: '',
  github: 'https://github.com/' + getRandomArrayElement(['marvin', 'williams', 'samudai']),
  poc_member_id: '',
  questions: {},
  captain: Boolean(Math.round(Math.random())),
  skills: ['Design', 'Design Systems', 'User Research', 'User Flow'],
  tags: ['Design', 'Develop'],
  payout_amount: 200,
  payout_currency: 'USDT',
  created_by: '',
}));
