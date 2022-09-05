import { BlockOutput } from '../utils/blocks';
import { QuarterCellOutput } from '../utils/calendar';
import clsx from 'clsx';
import { Dayjs } from 'dayjs';
import ProjectBlock from './ProjectBlock';
import { IProject } from 'root/@types/Project';

interface CellProps {
  className?: string;
  block: BlockOutput;
  day: QuarterCellOutput;
  compare: (date: Dayjs, project: IProject) => boolean;
}

const Cell: React.FC<CellProps> = ({ className, block, day, compare }) => {
  return (
    <li className={clsx(className)} data-today={day.detail.is_today}>
      {compare(day.date, block.project) && (
        <ProjectBlock cols={block.cols} project={block.project} members percentage />
      )}
    </li>
  );
};

export default Cell;
