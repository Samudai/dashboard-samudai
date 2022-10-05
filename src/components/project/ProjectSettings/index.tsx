import Popup from 'components/@popups/components/Popup/Popup';
import { useState } from 'react';
import styles from '../styles/ProjectSettings.module.scss';
import Project from './Project';
import Managment from './Managment';

interface ProjectSettingsProps {
  onClose?: () => void;
}

enum Tabs { 
  PROJECT = "Project",
  ACCESS_MANAGMENT = "Access Managment"
}

const ProjectSettings: React.FC<ProjectSettingsProps> = ({
  onClose
}) => {
  const [currentTab, setCurrentTab] = useState<Tabs>(Tabs.PROJECT);

  return (
    <Popup className={styles.root} onClose={onClose}>
      <h2 className={styles.title}>Settings</h2>
      <div className={styles.container}>
        <div className={styles.left}>
          <ul className={styles.tabs}>
            {Object.values(Tabs).map(tab => (
              <li 
                className={styles.tabsItem}
                data-active={tab === currentTab}
                onClick={() => setCurrentTab(tab)}
                key={tab}
              >{tab}</li>
            ))}
          </ul>
        </div>
        <div className={styles.right}>
          {currentTab === Tabs.PROJECT && <Project />}
          {currentTab === Tabs.ACCESS_MANAGMENT && <Managment />}
        </div>
      </div>
    </Popup>
  );
}

export default ProjectSettings;