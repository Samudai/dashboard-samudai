import ProfileProjectInfo from 'components/ProfileProjectInfo/ProfileProjectInfo';
import ProfileProjectTasks from 'components/ProfileProjectTasks/ProfileProjectTasks';
import { useTypedSelector } from 'hooks/useStore';
import React from 'react';
import { selectProjects } from 'store/features/projects/slice';
import './DashboardProjects.scss';

const DashboardProjects: React.FC = (props) => {
  const { data } = useTypedSelector(selectProjects);

  return (
    <React.Fragment>
      <ProfileProjectInfo 
        project={data[0]}
      />
      <ProfileProjectTasks 
        project={data[0]}
      />
    </React.Fragment>
  );
}

export default DashboardProjects;