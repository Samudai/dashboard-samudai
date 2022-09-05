import { NavLink } from 'react-router-dom';
import dayjs from 'dayjs';
import { IProject } from 'types/Project';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import Members from 'ui/Members/Members';
import BookIcon from 'ui/SVG/BookIcon';
import MarkIcon from 'ui/SVG/MarkIcon';
import TimerIcon from 'ui/SVG/TimerIcon';
import TextOverflow from 'ui/TextOverflow/TextOverflow';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import styles from '../styles/ProjectBlock.module.scss';
import clsx from 'clsx';

interface ProjectBlockProps {
  className?: string;
  project: IProject;
  members?: boolean;
  percentage?: boolean;
  cols: number;
}

const ProjectBlock: React.FC<ProjectBlockProps> = ({
  project,
  members,
  cols,
  percentage,
  className,
}) => {
  if (!project) return null;

  let link = replaceParam(routes.project, 'id', project.id);
  let { progress } = ProjectHelper.getStatistics(project);
  let contributors = ProjectHelper.getContributorsAll(project);
  let width = `calc(${100 * cols}% + ${2 * cols}px)`;

  progress = +progress.toFixed(0);

  return (
    <NavLink to={link} className={clsx(styles.root, className)} style={{ width }}>
      <div className={styles.wrapper} data-role="wrapper">
        {members && (
          <Members
            max={4}
            users={contributors.map((c) => c.avatar)}
            className={styles.members}
            hideMore
          />
        )}
        <BookIcon className={styles.bookIcon} />
        <div className={styles.content}>
          <TextOverflow className={styles.contentText}>{project.title}</TextOverflow>
          <p className={styles.contentDeadline}>
            <TimerIcon />
            <span>{dayjs(project.end_date).format('DD MMM')}</span>
          </p>
        </div>
      </div>
      {percentage && (
        <div className={styles.progress}>
          {progress === 100 && (
            <div className={styles.complete}>
              <MarkIcon />
            </div>
          )}
          {progress !== 100 && (
            <p className={styles.percentage}>{progress.toFixed(0)}%</p>
          )}
        </div>
      )}
    </NavLink>
  );
};

export default ProjectBlock;
