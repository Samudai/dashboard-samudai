import { ISkill } from 'utils/types/User';

export type DefaultTask = {
  title: string;
  description: string;
  skills: ISkill[];
}

export const generateDefaultTask = () => ({
  title: '',
  description: '',
  skills: []
} as DefaultTask);