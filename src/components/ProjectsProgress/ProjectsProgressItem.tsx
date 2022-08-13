import ChartIcons from 'ui/SVG/chart';

const ProjectsProgressItem = ({ title, count, maxWidth }: any) => {
  return (
    <li className="projects-progress-item" style={{ maxWidth }}>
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
