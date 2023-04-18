import React from 'react';
import { Outlet } from 'react-router-dom';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { selectAccess } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import useTabs from 'hooks/useTabs';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import Head from 'ui/head';
import styles from './messages.module.scss';

const Tabs = {
    Personal: '',
    Clans: 'clans',
    Collaboration: 'collaboration',
};

const Messages: React.FC = () => {
    const { activeTab, navigate } = useTabs(Tabs);
    const access = useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;

    return (
        <div className={styles.root}>
            <Head breadcrumbs={[{ name: 'Messages' }, { name: 'Personal' }]}>
                <header className={styles.header}>
                    <TabNavigation className={styles.headerTabs}>
                        {Object.values(Tabs).map((tab) => (
                            <TabNavigation.Button
                                active={activeTab === tab}
                                onClick={() => navigate(tab)}
                            >
                                <span>{tab || 'personal'}</span>
                            </TabNavigation.Button>
                        ))}
                    </TabNavigation>
                    {access && (
                        <Button color="green" className={styles.headerBtn}>
                            <PlusIcon />
                            <span>Create New</span>
                        </Button>
                    )}
                </header>
            </Head>
            <div className={clsx(styles.container, 'container')}>
                <div className={styles.chat}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Messages;
