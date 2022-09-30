import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { IProject } from 'utils/types/Project';
import Popup from 'components/@popups/components/Popup/Popup';
import { ProjectCard } from 'components/project';
import Members from 'ui/Members/Members';
import Progress from 'ui/Progress/Progress';
import BookIcon from 'ui/SVG/BookIcon';
import { ProjectApi } from 'utils/api/project';
import { ProjectHelper } from 'utils/helpers/ProjectHelper';
import styles from './styles/ActivityPopup.module.scss';
import ActivityLogs from './ActivityLogs';

interface ActivityPopupProps {}

const ActivityPopup: React.FC<ActivityPopupProps> = () => {
  const [projects, setProjects] = useState<IProject[]>([]);
  const [active, setActive] = useState<IProject | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await ProjectApi.getAll();
        setProjects(data);
        setActive(data[0]);
      } catch (e) {
        console.log(e);
      }
    })();
  }, []);

  return (
    <Popup className={styles.root}>
      <header className={styles.head}>
        <h2 className={styles.headTitle}>Recent Activity</h2>
      </header>
      {active && (
        <div className={styles.wrapper}>
          <div className={styles.content}>
            <div className={styles.info}>
              {/* <ProjectCard project={active} className={styles.infoCard} /> */}
              <div className={styles.infoBlock}>
                <div className={styles.infoBlockInner}>
                  <h4 className={styles.suptitle}>Team Members</h4>
                  <Members
                    // users={ProjectHelper.getContributorsAll(active).map((u) => u.avatar)}
                    className={styles.members}
                  />
                  <h4 className={styles.suptitle}>Progect Progress</h4>
                  <Progress
                    percent={ProjectHelper.getStatistics(active).progress}
                    className={styles.progress}
                  />
                </div>
              </div>
            </div>
            <ActivityLogs project={active} />
          </div>
          <div className={styles.sidebar}>
            <h3 className={styles.sidebarTitle}>Projects</h3>
            <ul className={styles.sidebarList}>
              {projects.map((project) => (
                <li
                  onClick={() => setActive(project)}
                  className={clsx(
                    styles.sidebarItem,
                    active.id === project.id && styles.sidebarItemActive
                  )}
                  key={project.id}
                >
                  <BookIcon className={styles.sidebarItemIcon} />
                  <p className={styles.sidebarItemName}>{project.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </Popup>
  );
};

export default ActivityPopup;
