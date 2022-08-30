import { IProject } from 'types/Project';
import ProjectCard from 'components/ProjectCard/ProjectCard';
import './ProjectList.scss';
import clsx from 'clsx';

interface ProjectListProps {
  projects: IProject[];
  className?: string;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, className }) => {
  return (
    <div className={clsx("project-list", className)}>
      <ul className="project-list__list orange-scrollbar" data-role="list">
        {projects.map((project) => (
          <li className="project-list__item" key={project.id}>
            <ProjectCard
              component='div'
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
