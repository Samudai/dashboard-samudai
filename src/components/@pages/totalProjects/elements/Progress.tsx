import React from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ProjectEnums, ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import { changeProjectid, selectActiveDao } from 'store/features/common/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import ChartIcons from 'ui/SVG/chart';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import { TaskStatus } from 'utils/types/Project';
import styles from '../styles/Progress.module.scss';

interface ProgressProps {
  statistic: ReturnType<typeof ProjectHelper.countStatusAll>;
  projects: ProjectResponse[];
}

const replaceName = (status: string) => {
  return (
    {
      [TaskStatus.NOT_STARTED]: 'To-Do',
      [TaskStatus.IN_WORK]: 'In Progress',
      [TaskStatus.REVIEW]: 'On Approval',
    }[status] || status
  );
};

const Progress: React.FC<ProgressProps> = ({ statistic, projects }) => {
  const items = Object.entries(statistic);
  const activeDAO = useTypedSelector(selectActiveDao);
  const navigate = useNavigate();
  const investment = projects.filter(
    (project) => project?.project_type === ProjectEnums.ProjectType.INVESTMENT
  );
  const defaultProject = projects.filter(
    (project) => project?.project_type === ProjectEnums.ProjectType.DEFAULT
  );
  const dispatch = useTypedDispatch();
  return (
    <div className={styles.root}>
      <ul className={styles.list}>
        <li
          className={styles.item}
          key={1}
          onClick={() => {
            dispatch(changeProjectid({ projectid: investment[0].project_id! }));

            navigate(`/${activeDAO}/projects/${investment?.[0]?.project_id}/board`);
          }}
        >
          <div className={styles.itemWrapper}>
            <div className={styles.itemContent}>
              <ChartIcons.FavoriteChart className={styles.itemIcon} />
              <p className={styles.itemInfo}>
                <strong>{investment?.[0]?.task_count}</strong>
                <span>{'Investment'}</span>
              </p>
            </div>
          </div>
        </li>
        <li
          className={styles.item}
          key={2}
          onClick={() => {
            dispatch(changeProjectid({ projectid: defaultProject[0].project_id! }));
            navigate(`/${activeDAO}/projects/${defaultProject?.[0]?.project_id}/board`);
          }}
        >
          <div className={styles.itemWrapper}>
            <div className={styles.itemContent}>
              <ChartIcons.FavoriteChart className={styles.itemIcon} />
              <p className={styles.itemInfo}>
                <strong>{defaultProject?.[0]?.task_count}</strong>
                <span>{'Other Tasks/Bounties'}</span>
              </p>
            </div>
          </div>
        </li>
        <li className={styles.item} key={3}>
          <div className={styles.itemWrapper}>
            <div className={styles.itemContent}>
              <ChartIcons.FavoriteChart className={styles.itemIcon} />
              <p className={styles.itemInfo}>
                <strong>1</strong>
                <span>{'Favourite 1'}</span>
              </p>
            </div>
          </div>
        </li>
        <li className={styles.item} key={4}>
          <div className={styles.itemWrapper}>
            <div className={styles.itemContent}>
              <ChartIcons.FavoriteChart className={styles.itemIcon} />
              <p className={styles.itemInfo}>
                <strong> 2</strong>
                <span>{'Favourite 2'}</span>
              </p>
            </div>
          </div>
        </li>
        {/* {items.map(([projectName, count]) => (
          <li className={styles.item} key={projectName}>
            <div className={styles.itemWrapper}>
              <div className={styles.itemContent}>
                <ChartIcons.FavoriteChart className={styles.itemIcon} />
                <p className={styles.itemInfo}>
                  <strong>{count}</strong>
                  <span>{replaceName(projectName)}</span>
                </p>
              </div>
            </div>
          </li>
        ))} */}
      </ul>
    </div>
  );
};

export default Progress;
