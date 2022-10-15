import { useState } from 'react';
import { ProjectResponse } from '@samudai_xyz/gateway-consumer-types';
import Popup from 'components/@popups/components/Popup/Popup';
import Managment from './Managment';
import Project from './Project';
import styles from '../styles/ProjectSettings.module.scss';

interface ProjectSettingsProps {
  onClose?: () => void;
  project: ProjectResponse;
}

enum Tabs {
  PROJECT = 'Project',
  ACCESS_MANAGMENT = 'Access Managment',
}

const ProjectSettings: React.FC<ProjectSettingsProps> = ({ onClose, project }) => {
  const [currentTab, setCurrentTab] = useState<Tabs>(Tabs.PROJECT);

  return (
    <Popup className={styles.root} onClose={onClose}>
      <h2 className={styles.title}>Settings</h2>
      <div className={styles.container}>
        <div className={styles.left}>
          <ul className={styles.tabs}>
            {Object.values(Tabs).map((tab) => (
              <li
                className={styles.tabsItem}
                data-active={tab === currentTab}
                onClick={() => setCurrentTab(tab)}
                key={tab}
              >
                {tab}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.right}>
          {currentTab === Tabs.PROJECT && <Project project={project} onClose={onClose} />}
          {currentTab === Tabs.ACCESS_MANAGMENT && <Managment project={project} />}
        </div>
      </div>
    </Popup>
  );
};

export default ProjectSettings;
