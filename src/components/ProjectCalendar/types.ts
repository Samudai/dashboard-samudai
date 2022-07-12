import { Moment } from 'moment';
import { CalendarCell } from "@/scripts/calendar";
import { Project } from "@store/features/projects/projectsTypes";

export type RenderBlockType = (props: RenderBlockProps) => JSX.Element;

export interface RenderBlockProps {
  cols: number;
  isOver: boolean;
  project: Project;
}

export interface ProjectCalendarProps {
  className?: string;
  renderBlock?: RenderBlockType;
  projects: Project[]; 
}

export interface ProjectCalenderRowProps {
  project: Project;
  date?: Moment;
  placeholder?: boolean;
  renderBlock?: RenderBlockType;
}

export interface ProjectCalendarCellProps {
  data: Project[];
  cell?: CalendarCell;
  placeholder?: boolean;
  renderBlock?: RenderBlockType;
}