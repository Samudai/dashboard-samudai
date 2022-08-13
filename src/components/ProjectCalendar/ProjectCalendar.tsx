import React, { useState } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import Block from 'components/Block/Block';
import NavButton from 'ui/NavButton/NavButton';
import { getCells } from 'utils/calendar';
import ProjectCalendarCell from './ProjectCalendarCell';
import { ProjectCalendarProps } from './types';
import './ProjectCalendar.scss';

const ProjectCalendar: React.FC<ProjectCalendarProps> = ({
  className,
  renderBlock,
  projects,
}) => {
  const [month, setMonth] = useState<dayjs.Dayjs>(dayjs());
  const [today, setToday] = useState<HTMLDivElement | null>(null);

  const onSetCurrentDay = (node: HTMLDivElement) => {
    setToday(node);
  };

  const onPrevMonth = () => {
    const prev = month.subtract(1, 'month');
    setMonth(prev);
  };

  const onNextMonth = () => {
    const next = month.add(1, 'month');
    setMonth(next);
  };

  const currentMonthProjects = projects.filter(
    ({ startDate, endDate }) =>
      month.isSame(dayjs(startDate), 'month') && month.isSame(dayjs(endDate), 'month')
  );

  return (
    <Block className={clsx('project-calendar', className)}>
      <div className="project-calendar__header">
        <NavButton className="project-calendar__header-btn" onClick={onPrevMonth} />
        <h3 className="project-calendar__header-label">
          <strong>{month.format('MMM')}</strong> <span>{month.format('YYYY')}</span>
        </h3>
        <NavButton
          className="project-calendar__header-btn"
          variant="next"
          onClick={onNextMonth}
        />
      </div>
      <div className="project-calendar__body">
        <div className="project-calendar__cells">
          <ProjectCalendarCell
            key="placeholder"
            data={currentMonthProjects}
            placeholder
          />
          {getCells({ month, onlyMonth: true })
            .flat()
            .map((cell) => (
              <ProjectCalendarCell
                cell={cell}
                key={cell.date.format()}
                data={currentMonthProjects}
                renderBlock={renderBlock}
              />
            ))}
        </div>
      </div>
    </Block>
  );
};

export default ProjectCalendar;
