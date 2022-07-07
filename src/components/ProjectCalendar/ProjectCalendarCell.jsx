import React from 'react';
import cn from 'classnames';
import moment from 'moment';

const ProjectCalendarCell = ({ renderBlock, data, date }) => {
  const rowLength = Math.max(data.length, 10);
  const currentDay = moment(date);
  const isToday = moment(date).isSame(new Date());

  return (
    <div className={cn('project-calendar-cell', { today: isToday })}>
      <div className="project-calendar-cell__head">
        <h4 className="project-calendar-cell__title">
          <strong>{currentDay.format('DD')}</strong>
          <span>{currentDay.format('ddd')}</span>
        </h4>
      </div>
      <div className="project-calendar-cell__table">
        {Array.from({ length: rowLength }).map((_, id) => (
          <div className="project-calendar-cell__row" key={id}>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectCalendarCell;
