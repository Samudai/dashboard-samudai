import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import dayjs from 'dayjs';
import routes from 'root/router/routes';
import Members from 'ui/Members/Members';
import MarkIcon from 'ui/SVG/MarkIcon';
import TimerIcon from 'ui/SVG/TimerIcon';
import { getProjectStats } from 'utils/comps/project';
import './RenderBlockSummury.scss';
import BookIcon from 'ui/SVG/BookIcon';

const RenderBlockSummury = ({ cols, project, isOver }) => {
  const width = cols * 100 + '%';
  const { title, endDate } = project;
  const { progress, members } = getProjectStats(project);
  const href = routes.projectsBoard.replace(':id', project.id);

  return (
    <NavLink
      to={href}
      className={clsx('project-block-sum', { over: isOver })}
      style={{ width }}
    >
      <ul className="project-block-sum__list">
        <div className="project-block-sum__col">
          <Members users={members} hideMore />
        </div>
        <div className="project-block-sum__col project-block-sum__col_time">
          <BookIcon className='project-block-sum__book' />
          <div className="project-block-sum__info">
            <h4 className="project-block-sum__title">{title}</h4>
            <p className="project-block-sum__time">
              <TimerIcon />
              <span>{dayjs(endDate).format('DD MMM')}</span>
            </p>
          </div>
        </div>
        <div className="project-block-sum__col project-block-sum__col_progress">
          {progress === 100 ? (
            <div className="project-block-sum__complete">
              <MarkIcon />
            </div>
          ) : (
            <div className="project-block-sum__progress">{progress}%</div>
          )}
        </div>
      </ul>
    </NavLink>
  );
};

export default RenderBlockSummury;
