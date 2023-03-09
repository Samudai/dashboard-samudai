import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import clsx from 'clsx';
import useInput from 'hooks/useInput';
import ColorPalette from 'components/chat/elements/ColorPalette';
import { HatAvatar, HatTitle } from 'components/chat/elements/Components';
import Content from 'components/chat/elements/Content';
import ControlPanel from 'components/chat/elements/ControlPanel';
import Hat from 'components/chat/elements/Hat';
import Message from 'components/chat/elements/Message';
import Settings from 'components/chat/elements/Settings';
import Sidebar from 'components/chat/elements/Sidebar';
import Workspace from 'components/chat/elements/Workspace';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import { data as messagesData } from '../temp_data';
import Attachments from './Attachments';
import styles from '../styles/Personal.module.scss';
import PlusIcon from 'ui/SVG/PlusIcon';
import Button from 'ui/@buttons/Button/Button';

const data = [
  {
    id: '1',
    link: 'alenawilliams01',
    name: 'Alena Williams',
    verified: true,
    img: '/img/icons/user-1.png',
    time: Date.now() - 1000 * 600,
    messages: 99,
  },
  {
    id: '2',
    link: 'alenawilliams02',
    name: 'Alena Williams',
    verified: true,
    img: '/img/icons/user-2.png',
    time: Date.now() - 1000 * 750,
    messages: 129,
  },
  {
    id: '3',
    link: 'alenawilliams03',
    name: 'Alena Williams',
    verified: true,
    img: '/img/icons/user-1.png',
    time: Date.now() - 1000 * 100,
    messages: 12,
  },
];

const Tabs = {
  DaoMembers: 'DAO Members',
  Connections: 'Connections',
};

const Personal: React.FC = (props) => {
  const [activeChat, setActiveChat] = useState<string | null>(null);
  const [value, setValue] = useInput<HTMLTextAreaElement>('');
  const [search, setSearch] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>(Tabs.DaoMembers);
  const [isAttachments, setAttachments] = useState<boolean>(false);
  const [isPalette, setPalette] = useState<boolean>(false);
  const listRef = useRef<HTMLUListElement>(null);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, []);

  return (
    <div className={clsx(styles.chat, activeChat !== null && styles.chat_active)}>
      {/* {activeChat && (
        <button className={styles.allMessagesBtn} onClick={setActiveChat.bind(null, null)}>
          <ArrowLeftIcon />
          <span>All Messages</span>
        </button>
      )} */}
      <Sidebar
        title="All Messages"
        className={styles.sidebar}
        classNameHead={styles.sidebarHead}
        searchProps={{
          placeholder: 'Search chat',
          value: search,
          onChange: handleSearchChange,
        }}
        controls={
          <React.Fragment>
            <Button color='green' className={styles.createNewBtn}>
              <PlusIcon />
              <span>Create New</span>
            </Button>
            <div className={styles.sidebarControls}>
              {Object.values(Tabs).map((tab) => (
                <button
                  onClick={() => setActiveTab(tab)}
                  className={styles.sidebarControlsBtn}
                  data-active={tab === activeTab}
                  key={tab}
                >
                  {tab}
                </button>
              ))}
            </div>
          </React.Fragment>
        }
      >
        {data
          .sort((i1, i2) => i2.time - i1.time)
          .map((item) => (
            <Sidebar.Item
              type="person"
              key={item.id}
              data={item}
              onClick={setActiveChat.bind(null, item.id)}
            />
          ))}
      </Sidebar>
      <Content className={styles.content}>
        {isAttachments && <Attachments onClickBack={() => setAttachments(false)} />}
        {!isAttachments && (
          <React.Fragment>
            <Hat className={styles.hat}>
              <div className={styles.hatLeft}>
                <HatAvatar img="/img/icons/user-1.png" />
                <HatTitle text="Alena Williams" className={styles.hatTitle} />
              </div>
              <Settings>
                <Settings.Item
                  icon="/img/icons/off-notifications.svg"
                  title="Turn off notifications"
                />
                <Settings.Item
                  icon="/img/icons/change-colors.svg"
                  title="Change colors"
                  onClick={() => setPalette(!isPalette)}
                  popup={isPalette && <ColorPalette onClose={() => setPalette(false)} />}
                />
                <Settings.Item
                  icon="/img/icons/view-attachments.svg"
                  title="View Attachments"
                  onClick={() => setAttachments(true)}
                />
                <Settings.Item
                  icon="/img/icons/delete-history.svg"
                  title="Delete history"
                />
              </Settings>
            </Hat>
            <Workspace className={styles.workspace}>
              <ul className={clsx(styles.messages, 'orange-scrollbar')} ref={listRef}>
                {/* {messagesData.map((message, id, arr) => (
                  <Message
                    showAvatar
                    key={message.id}
                    me={message.id === '2'}
                    data={message}
                  />
                ))} */}
              </ul>
              <ControlPanel className={styles.panel} value={value} onChange={setValue} />
            </Workspace>
          </React.Fragment>
        )}
      </Content>
    </div>
  );
};

export default Personal;
