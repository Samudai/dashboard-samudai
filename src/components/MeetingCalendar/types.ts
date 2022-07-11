import { MomentInput } from 'moment';

export interface ProjectItem {
  date: MomentInput;
  meetings: null[];
}
export type CalendarProjects = ProjectItem[];