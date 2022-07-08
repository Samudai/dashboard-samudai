import React from 'react';
import moment from 'moment';

const ProjectCalenderRow = ({ RenderBlock, project, date, placeholder }) => {
  const isSameDay = date && moment(project.startDate).isSame(date, 'day');

  if (placeholder || !isSameDay) {
    return <div className="project-calendar-cell__row"></div>;
  }

  const {startDate, endDate} = project;
  let lastMonth = moment(date).endOf('month');
  let cols = Math.abs(moment(endDate).diff(startDate, 'd'));
  let maxCols = Math.abs(moment(lastMonth).diff(startDate, 'd'));
  
  return (
    <div className="project-calendar-cell__row">
      <RenderBlock
        cols={Math.min(cols, maxCols)}
        isOver={cols > maxCols}
        project={project}
      />
    </div>
  );
};

export default ProjectCalenderRow;
