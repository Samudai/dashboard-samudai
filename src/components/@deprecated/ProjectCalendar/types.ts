import dayjs from 'dayjs';
import { IProject } from 'types/Project';
import { CalendarCell } from 'root/utils/calendar';

export type RenderBlockType = React.FC<RenderBlockProps>;
export interface RenderBlockProps {
  cols: number;
  isOver: boolean;
  project: IProject;
}

export interface ProjectCalendarProps {
  className?: string;
  renderBlock?: RenderBlockType;
  projects: IProject[];
}

export interface ProjectCalenderRowProps {
  project: IProject;
  date?: dayjs.Dayjs;
  placeholder?: boolean;
  renderBlock?: RenderBlockType;
}

export interface ProjectCalendarCellProps {
  data: IProject[];
  cell?: CalendarCell;
  placeholder?: boolean;
  renderBlock?: RenderBlockType;
}
