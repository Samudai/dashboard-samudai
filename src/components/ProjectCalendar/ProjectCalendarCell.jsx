import React from 'react';
import cn from 'classnames';
import ProjectCalenderRow from './ProjectCalenderRow';

const ProjectCalendarCell = ({
  renderBlock: RenderBlock,
  data,
  isToday,
  date,
  placeholder,
}) => {
  return (
    <div className={cn('project-calendar-cell', { today: isToday })}>
      <div className="project-calendar-cell__head">
        <h4 className="project-calendar-cell__title">
          <strong>{placeholder ? 0 : date.format('DD')}</strong>
          <span>{placeholder ? 0 : date.format('ddd')}</span>
        </h4>
      </div>
      <div className="project-calendar-cell__table">
        {data.map((project, id) => (
          <ProjectCalenderRow
            key={id}
            project={project}
            date={date}
            placeholder={placeholder}
            RenderBlock={RenderBlock}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectCalendarCell;
