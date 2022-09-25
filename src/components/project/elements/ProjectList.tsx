import clsx from 'clsx';
import { IProject } from 'utils/types/Project';
import ProjectCard from './ProjectCard';
import styles from '../styles/ProjectList.module.scss';

interface ProjectListProps {
  projects: IProject[];
  className?: string;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, className }) => {
  return (
    <div className={clsx(styles.root, className)}>
      <ul className={clsx("orange-scrollbar", styles.list)} data-role="list">
        {projects.map((project) => (
          <li className={styles.listItem} key={project.id}>
            <ProjectCard
              component="div"
              key={project.id}
              project={project}
              visibility={project.visibility}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectList;
