import { NavLink, useLocation, useNavigate, useParams } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import {
    selectAccessList,
    selectActiveDao,
    selectActiveDaoName,
} from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import { SettingsRoute } from 'pages/settings/utils/settings-routes';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import Head from 'ui/head';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import styles from './settings.layout.module.scss';

interface SettingsLayoutProps {
    routes: (daoid?: string, memberId?: string) => SettingsRoute[];
    className?: string;
    children?: React.ReactNode;
}

const SettingsLayout: React.FC<SettingsLayoutProps> = ({ routes, children, className }) => {
    const { daoid } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const router = routes(daoid, getMemberId());
    const activeDao = useTypedSelector(selectActiveDao);
    const activeName = useTypedSelector(selectActiveDaoName);
    const access =
        useTypedSelector(selectAccessList)?.[activeDao!] === AccessEnums.AccessType.MANAGE_DAO;
    const currentRoute = router.find((route) =>
        new RegExp(route.baseUrl, 'i').test(location.pathname)
    );
    return !currentRoute ? null : (
        <div className={clsx(styles.root, className)}>
            <Head breadcrumbs={[{ name: 'Settings' }, { name: currentRoute.name }]}>
                {/* <div className={styles.root_head} data-analytics-parent="settings_header">
                    <TabNavigation className={styles.pages}>
                        {router.map((route) => (
                            <TabNavigation.Button
                                className={styles.pagesItem}
                                active={new RegExp(route.baseUrl, 'i').test(location.pathname)}
                                onClick={() => {
                                    if (route.name === 'DAO') {
                                        if (!access || activeDao === '') {
                                            toast(
                                                'Failure',
                                                5000,
                                                'You do not have appropriate access for this action',
                                                ''
                                            )();
                                            navigate(`/${getMemberId()}/settings/contributor`);
                                        } else {
                                            navigate(route.baseUrl + route.initial);
                                        }
                                    } else {
                                        navigate(route.baseUrl + route.initial);
                                    }
                                }}
                                data-analytics-click={route.name}
                            >
                                <span>
                                    {route.name !== 'DAO'
                                        ? route.name
                                        : !access || activeDao === ''
                                        ? 'Admin Settings'
                                        : activeName}
                                </span>
                            </TabNavigation.Button>
                        ))}
                    </TabNavigation>
                </div> */}
            </Head>
            <div
                className={clsx('container', styles.container)}
                data-analytics-parent="settings_sidebar"
            >
                <div className={styles.layout}>
                    <div className={styles.tabs}>
                        <h1 className={styles.title}>Settings</h1>
                        <ul className={styles.tabsList}>
                            {Object.entries(currentRoute.paths).map(([name, path]) => (
                                <li className={styles.tabsItem} key={name}>
                                    <NavLink
                                        to={
                                            typeof path === 'string'
                                                ? currentRoute.baseUrl + path
                                                : path()
                                        }
                                        className={styles.tabsLink}
                                        end
                                        data-analytics-click={name}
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
