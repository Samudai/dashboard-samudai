import { IProject } from 'root/@types/Project';
import AllProjects from 'components/@pages/profile/AllProjects/AllProjects';
import LastActiveProject from 'components/@widgets/LastActiveProject/LastActiveProject';
import styles from './ProjectsInfo.module.scss';

interface ProjectsInfoProps {
  project: IProject;
}

const ProjectsInfo: React.FC<ProjectsInfoProps> = ({ project }) => {
  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <LastActiveProject project={project} />
      </div>
      <div className={styles.right}>
        <AllProjects />
      </div>
    </div>
  );
};

export default ProjectsInfo;
