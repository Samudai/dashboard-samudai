import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import dayjs from 'dayjs';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import Members from 'ui/Members/Members';
import BookIcon from 'ui/SVG/BookIcon';
import MarkIcon from 'ui/SVG/MarkIcon';
import TimerIcon from 'ui/SVG/TimerIcon';
import TextOverflow from 'ui/TextOverflow/TextOverflow';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import { RenderBlockProps } from '../types';
import './RenderBlockSummury.scss';

const RenderBlockSummury: React.FC<RenderBlockProps> = ({ cols, project, isOver }) => {
  const width = cols * 100 + '%';
  const { title, end_date } = project;
  const { progress } = ProjectHelper.getStatistics(project);
  const contributors = ProjectHelper.getContributorsAll(project);
  const href = replaceParam(routes.project, 'id', project.id);

  return (
    <NavLink
      to={href}
      className={clsx('project-block-sum', { over: isOver })}
      style={{ width }}
    >
      <ul className="project-block-sum__list">
        <div className="project-block-sum__col">
          <Members users={contributors.map((c) => c.avatar)} hideMore />
        </div>
        <div className="project-block-sum__col project-block-sum__col_time">
          <BookIcon className="project-block-sum__book" />
          <div className="project-block-sum__info">
            {/* <h4 className="project-block-sum__title">{title}</h4> */}
            <TextOverflow className="project-block-sum__title">{title}</TextOverflow>
            <p className="project-block-sum__time">
              <TimerIcon />
              <span>{dayjs(end_date).format('DD MMM')}</span>
            </p>
          </div>
        </div>
        <div className="project-block-sum__col project-block-sum__col_progress">
          {progress === 100 ? (
            <div className="project-block-sum__complete">
              <MarkIcon />
            </div>
          ) : (
            <div className="project-block-sum__progress">{progress.toFixed(0)}%</div>
          )}
        </div>
      </ul>
    </NavLink>
  );
};

export default RenderBlockSummury;
