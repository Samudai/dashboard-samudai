import clsx from 'clsx';
import { IProject } from 'utils/types/Project';
import Progress from 'ui/Progress/Progress';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import ProjectCard from './ProjectCard';
import styles from '../styles/ProjectActive.module.scss';
import Members from 'ui/Members/Members';
import {IMember, ProjectResponse} from '@samudai_xyz/gateway-consumer-types';
import { IUser } from 'utils/types/User';

interface ProjectActiveProps {
  className?: string;
  project: ProjectResponse;
}

const ProjectActive: React.FC<ProjectActiveProps> = ({ className, project }) => {
  // const { progress } = ProjectHelper.getStatistics(project);
  // const contributors = ProjectHelper.getContributorsAll(project);
  const contributors: any[] = [];
  
  return (
    <div className={clsx(styles.root, className)}>
      <div className={styles.wrapper} data-role="pa-wrapper">
        <ProjectCard project={project} className={styles.card} />
        <div className={styles.info}>
          <div className={styles.infoWrapper}>
            <h4 className={styles.suptitle}>Team Members</h4>
            <Members 
              users={contributors.map(c => c.avatar)}
              className={styles.members}
            />
            <h4 className={styles.suptitle}>Project Progress</h4>
            <Progress
              percent={100}
              className={styles.progress}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectActive;
