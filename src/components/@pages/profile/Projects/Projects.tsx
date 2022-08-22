import React from 'react';
import { selectProjects } from 'store/features/projects/slice';
import { useTypedSelector } from 'hooks/useStore';
import ProfileProjectInfo from 'components/ProfileProjectInfo/ProfileProjectInfo';
import ProfileProjectTasks from 'components/ProfileProjectTasks/ProfileProjectTasks';
import styles from './Projects.module.scss';

const Projects: React.FC = () => {
  const { data } = useTypedSelector(selectProjects);

  return (
    <React.Fragment>
      <ProfileProjectInfo project={data[0]} />
      <ProfileProjectTasks project={data[0]} />
    </React.Fragment>
  );
};

export default Projects;
