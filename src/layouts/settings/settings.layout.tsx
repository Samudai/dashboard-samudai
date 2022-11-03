import { NavLink, useLocation, useNavigate, useNavigation, useParams } from 'react-router-dom';
import clsx from 'clsx';
import { SettingsRoute } from 'pages/settings/utils/settings-routes';
import Header from 'components/Header/Header';
import styles from './settings.layout.module.scss';
import TabNavigation from 'ui/TabNavigation/TabNavigation';

interface SettingsLayoutProps {
  routes: (daoid?: string) => SettingsRoute[];
  className?: string;
  children?: React.ReactNode;
}

const SettingsLayout: React.FC<SettingsLayoutProps> = ({
  routes,
  children,
  className,
}) => {
  const { daoid } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const router = routes(daoid);

  const currentRoute = router.find((route) =>
    new RegExp(route.baseUrl, 'i').test(location.pathname)
  );

  return !currentRoute ? null : (
    <div className={clsx(styles.root, className)}>
      <Header title="DAO" />
      <div className={clsx('container', styles.container)}>
        <TabNavigation
          className={styles.pages}
        >
          {router.map(route => (
            <TabNavigation.Button
              className={styles.pagesItem}
              active={new RegExp(route.baseUrl, 'i').test(location.pathname)}
              onClick={() => navigate(route.baseUrl + route.initial)}
            >
              {route.name}
            </TabNavigation.Button>
          ))}
        </TabNavigation>
        <h1 className={styles.title}>Settings</h1>
        <div className={styles.layout}>
          <div className={styles.tabs}>
            <ul className={styles.tabsList}>
              {Object.entries(currentRoute.paths).map(([name, path]) => (
                <li className={styles.tabsItem} key={name}>
                  <NavLink
                    to={typeof path === 'string' ? currentRoute.baseUrl + path : path()}
                    className={styles.tabsLink}
                    end
                  >
                    {name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default SettingsLayout;
