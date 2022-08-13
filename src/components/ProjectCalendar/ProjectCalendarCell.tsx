import React from 'react';
import clsx from 'clsx';
import ProjectCalenderRow from './ProjectCalenderRow';
import { ProjectCalendarCellProps } from './types';

type ProjectCalendarCellType = ProjectCalendarCellProps;

const ProjectCalendarCell: React.FC<ProjectCalendarCellType> = ({
  renderBlock,
  data,
  cell,
  placeholder
}) => {
  return (
    <div className={clsx('project-calendar-cell', { today: cell?.detail.is_today })}>
      <div className="project-calendar-cell__head">
        <h4 className="project-calendar-cell__title">
          <strong>{placeholder ? 0 : cell?.date.format('DD')}</strong>
          <span>{placeholder ? 0 : cell?.date.format('ddd')}</span>
        </h4>
      </div>
      <div className="project-calendar-cell__table">
        {data.map((project, id) => (
          <ProjectCalenderRow
            key={id}
            project={project}
            date={cell?.date}
            placeholder={placeholder}
            renderBlock={renderBlock}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectCalendarCell;
