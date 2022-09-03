import dayjs, { Dayjs } from 'dayjs';
import { IProject } from 'types/Project';
import { TabVariants } from '../utils';

interface DayBlocksOutput {
  project: IProject;
  start_date: Dayjs;
  end_date: Dayjs;
  cols: number;
}

export function getDayBlocks(projects: IProject[], month: Dayjs, tab: TabVariants) {
  const blocks: DayBlocksOutput[] = [];

  for (let project of projects) {
    let start_date = dayjs(project.start_date);
    let end_date = dayjs(project.end_date);
    let afterMonth = start_date.isAfter(month, 'M');
    let beforeMonth = end_date.isBefore(month, 'M');
    let prevMonth = start_date.isBefore(month, 'M');
    let nextMonth = end_date.isAfter(month, 'M');

    if (afterMonth || beforeMonth) {
      continue;
    }

    if (prevMonth) {
      start_date = month.startOf('M');
    }

    if (nextMonth) {
      end_date = month.endOf('M');
    }

    let cols = Math.max(end_date.diff(start_date, 'd'), 2.8);

    blocks.push({
      start_date,
      end_date,
      project,
      cols,
    });
  }

  return blocks;
}
