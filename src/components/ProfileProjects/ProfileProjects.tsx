import { IProject } from 'types/Project';
import ProjectCard from 'components/ProjectCard/ProjectCard';
import './ProfileProjects.scss';
import clsx from 'clsx';

interface ProfileProjectsProps {
  projects: IProject[];
  className?: string;
}

const ProfileProjects: React.FC<ProfileProjectsProps> = ({ projects, className }) => {
  return (
    <div className={clsx("profile-projects", className)}>
      <ul className="profile-projects__list orange-scrollbar">
        {projects.map((project) => (
          <div className="profile-projects__item">
            <ProjectCard
              key={project.id}
              project={project}
              visibility={project.visibility}
            />
          </div>
        ))}
      </ul>
    </div>
  );
};

export default ProfileProjects;
