import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import { IProject } from 'utils/types/Project';

export type TabVariants = 'day' | 'week' | 'month';

export const Tabs = {
  Day: 'day',
  Week: 'week',
  Month: 'month',
};

export const getProjectCols = (project: ProjectResponse, tab: TabVariants) => {
  let unit: 'd' | 'M' = tab === 'day' || tab === 'week' ? 'd' : 'M';
  let cols: number = dayjs(project.end_date).diff(project.start_date, unit);

  return cols;
};
