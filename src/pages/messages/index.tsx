import React, { useEffect, useRef } from 'react';
import { Outlet } from 'react-router-dom';
import * as PushAPI from '@pushprotocol/restapi';
import { ENV } from '@pushprotocol/restapi/src/lib/constants';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { changeChatKey, changeChatUser, selectChatKey, selectChatUser, setChats } from 'store/features/chats/slice';
import { selectAccess, selectAccount, selectProvider } from 'store/features/common/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import useTabs from 'hooks/useTabs';
import Header from 'components/Header/Header';
import Button from 'ui/@buttons/Button/Button';
import PlusIcon from 'ui/SVG/PlusIcon';
import TabNavigation from 'ui/TabNavigation/TabNavigation';
import styles from 'styles/pages/messages.module.scss';
import { setOpenMessagePopup } from 'store/features/messages/slice';

const Tabs = {
  Personal: '',
  // Clans: 'clans',
  // Collaboration: 'collaboration',
};

const Messages: React.FC = () => {
  const { activeTab, navigate } = useTabs(Tabs);
  const access = useTypedSelector(selectAccess) === AccessEnums.AccessType.MANAGE_DAO;

  const dispatch = useTypedDispatch();

  return (
    <div className={styles.root}>
      <Header hello />
      <div className={clsx(styles.container, 'container')}>
        <header className={styles.header}>
          <TabNavigation className={styles.headerTabs}>
            {Object.values(Tabs).map((tab) => (
              <TabNavigation.Button
                key={tab}
                active={activeTab === tab}
                onClick={() => navigate(tab)}
              >
                <span>{tab || 'personal'}</span>
              </TabNavigation.Button>
            ))}
          </TabNavigation>
          <Button color="green" className={styles.headerBtn} onClick={() => dispatch(setOpenMessagePopup(true))}>
            <PlusIcon />
            <span>Create New</span>
          </Button>
        </header>
        <div className={styles.chat}>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Messages;
