import React from 'react';
import Members from '@ui/Members/Members';
import Progress from '@ui/Progress/Progress';

const ActiveProjectsInfo = ({ members, tasks, done }) => {
  const percent = Math.floor((done / tasks) * 100);

  console.log(done, tasks);

  return (
    <div className="active-projects-info">
      <h3 className="active-projects-info__title">Team Members</h3>
      <Members users={members} className="active-projects-info__members" />
      <div className="active-projects-info__stats">
        <h3 className="active-projects-info__title">Progect Progress</h3>
        <div className="active-projects-info__stats-chart">
          <span className="active-projects-info__stats-value">{percent}%</span>
          <Progress percent={percent} className="active-projects-info__stats-line" />
        </div>
      </div>
    </div>
  );
};

export default ActiveProjectsInfo;
