import { FC } from 'react';
import clsx from 'clsx';
import PlusIcon from 'ui/SVG/PlusIcon';
import { CalendarCell } from 'utils/calendar';
import { CalendarProjects } from '../utils/types';
import { formatDateToDay, getCurrentDateProject } from '../utils/utils';

type CellItemProps = CalendarCell & {
  currentProjects: CalendarProjects;
};

const CellItem: FC<CellItemProps> = ({ date, currentProjects }) => {
  const currentProject = getCurrentDateProject(date, currentProjects);

  return (
    <li
      className={clsx('meeting-calendar__cell', {
        active: currentProject,
      })}
    >
      <button className="meeting-calendar__cell-wrapper">
        <div className="meeting-calendar__cell-content">
          <span className="meeting-calendar__cell-day">{formatDateToDay(date)}</span>
          {currentProject && (
            <span className="meeting-calendar__meeting">
              {currentProject.meetings.length} meeting
            </span>
          )}
          <PlusIcon className="meeting-calendar__plus-icon" />
        </div>
      </button>
    </li>
  );
};

export default CellItem;
