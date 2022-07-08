import React, { useState } from 'react';
import cn from 'classnames';
import moment from 'moment';
import { getCells } from '@components/Calendar/utils';
import Block from '@components/Block/Block';
import NavButton from '@ui/NavButton/NavButton';
import ProjectCalendarCell from './ProjectCalendarCell';
import './ProjectCalendar.scss';

const ProjectCalendar = ({ className, renderBlock, projects }) => {
  const [month, setMonth] = useState(moment());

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
    <Block className={cn('project-calendar', className)}>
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
                {...cell}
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
