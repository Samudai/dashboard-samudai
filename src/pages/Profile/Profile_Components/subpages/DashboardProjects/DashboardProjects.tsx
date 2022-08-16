import ProjectTasks from 'components/ProjectTasks/ProjectTasks';
import { useTypedSelector } from 'hooks/useStore';
import React from 'react';
import { selectProjects } from 'store/features/projects/slice';
import './DashboardProjects.scss';

const DashboardProjects: React.FC = (props) => {
  const { data } = useTypedSelector(selectProjects);

  return (
    <React.Fragment>
      <ProjectTasks 
        project={data[0]}
      />
    </React.Fragment>
  );
}

export default DashboardProjects;