import ChartIcons from 'ui/SVG/chart';

interface ProjectsProgressItemProps {
  title: string;
  count: string | number;
}

const ProjectsProgressItem: React.FC<ProjectsProgressItemProps> = ({
  title,
  count,
}) => {
  return (
    <li className="projects-progress-item">
      <div className="projects-progress-item__wrapper">
        <div className="projects-progress-item__content">
          <ChartIcons.FavoriteChart className="projects-progress-item__icon" />
          <p className="projects-progress-item__info">
            <strong>{count}</strong>
            <span>{title}</span>
          </p>
        </div>
      </div>
    </li>
  );
};

export default ProjectsProgressItem;
