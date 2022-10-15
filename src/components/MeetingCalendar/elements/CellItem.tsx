import { FC, useState } from 'react';
import { CalendarProjects } from '../utils/types';
import { formatDateToDay, getCurrentDateProject } from '../utils/utils';
import clsx from 'clsx';
import { Dayjs } from 'dayjs';
import PlusIcon from 'ui/SVG/PlusIcon';
import { CalendarCell } from 'utils/calendar';

type CellItemProps = CalendarCell & {
  currentProjects: CalendarProjects;
  tooltipId?: string;
  setActiveTooltip: (active: boolean) => void;
  setTooltipData: (data: Dayjs | null) => void;
};

const CellItem: FC<CellItemProps> = ({
  date,
  currentProjects,
  setActiveTooltip,
  setTooltipData,
}) => {
  const currentProject = getCurrentDateProject(date, currentProjects);

  const handleMouseEnter = () => {
    setActiveTooltip(true);
    setTooltipData(date);
  };

  const handleMouseLeave = () => {
    setActiveTooltip(false);
  };

  return (
    <li
      className={clsx('meeting-calendar__cell', {
        active: currentProject,
      })}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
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
