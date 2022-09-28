import { NavLink, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import Header from 'components/Header/Header';
import styles from './settings.layout.module.scss';

interface SettingsLayoutProps {
  className?: string;
  children?: React.ReactNode;
}

const Pages = {
  'Profile': '/settings',
  'Access Managment': '/settings/access-managment',
  'Token Gating': '/settings/token-gating',
  'Payments': '/payments',
  'Integrations': '/settings/integrations',
};

const SettingsLayout: React.FC<SettingsLayoutProps> = ({ children, className }) => {
  return (
    <div className={clsx(styles.root, className)}>
      <Header title="DAO" />
      <div className={clsx('container', styles.container)}>
        <h1 className={styles.title}>Settings</h1>
        <div className={styles.layout}>
          <div className={styles.tabs}>
            <ul className={styles.tabsList}>
              {Object.entries(Pages).map(([name, path]) => (
                <li className={styles.tabsItem} key={name}>
                  <NavLink to={path} className={styles.tabsLink} end>
                    {name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.content}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsLayout;
