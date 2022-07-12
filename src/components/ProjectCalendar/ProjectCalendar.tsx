import React, { useState } from 'react';
import clsx from 'clsx';
import moment, { Moment } from 'moment';
import { getCells } from '@/scripts/calendar';
import Block from '@components/Block/Block';
import NavButton from '@ui/NavButton/NavButton';
import ProjectCalendarCell from './ProjectCalendarCell';
import './ProjectCalendar.scss';
import { ProjectCalendarProps } from './types';

const ProjectCalendar: React.FC<ProjectCalendarProps> = ({
  className,
  renderBlock,
  projects,
}) => {
  const [month, setMonth] = useState<Moment>(moment());

  const onPrevMonth = () => {
    const prev = moment(month).subtract(1, 'month');
    setMonth(prev);
  };

  const onNextMonth = () => {
    const next = moment(month).add(1, 'month');
    setMonth(next);
  };

  const currentMonthProjects = projects.filter(
    ({ startDate, endDate }) =>
      month.isSame(moment(startDate), 'M') && month.isSame(moment(endDate), 'M'),
  );

  return (
    <Block className={clsx('project-calendar', className)}>
      <div className="project-calendar__header">
        <NavButton className="project-calendar__header-btn" onClick={onPrevMonth} />
        <h3 className="project-calendar__header-label">
          <strong>{moment(month).format('MMM')}</strong>{' '}
          <span>{moment(month).format('Y')}</span>
        </h3>
        <NavButton
          className="project-calendar__header-btn"
          type="next"
          onClick={onNextMonth}
        />
      </div>
      <div className="project-calendar__body">
        <div className="project-calendar__cells">
          <ProjectCalendarCell key="placeholder" data={currentMonthProjects} placeholder />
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
