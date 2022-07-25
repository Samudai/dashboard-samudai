import React from 'react';
import dayjs from 'dayjs';
import { ProjectCalenderRowProps } from './types';

const ProjectCalenderRow: React.FC<ProjectCalenderRowProps> = ({
  renderBlock: RenderBlock,
  project,
  date,
  placeholder,
}) => {
  const isSameDay = date && dayjs(project.startDate).isSame(date, 'day');

  if (placeholder || !isSameDay) {
    return <div className="project-calendar-cell__row"></div>;
  }

  const { startDate, endDate } = project;
  const start = dayjs(startDate);
  const end = dayjs(endDate);
  const lastMonth = date.endOf('month');

  let cols = Math.abs(end.diff(start, 'day'));
  let maxCols = Math.abs(lastMonth.diff(start, 'day'));

  return (
    <div className="project-calendar-cell__row">
      {RenderBlock && (
        <RenderBlock
          cols={Math.min(cols, maxCols)}
          isOver={cols > maxCols}
          project={project}
        />
      )}
    </div>
  );
};

export default ProjectCalenderRow;
