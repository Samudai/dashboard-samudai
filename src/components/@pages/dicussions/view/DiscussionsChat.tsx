import { useOutletContext, useParams } from 'react-router-dom';
import DiscussionsList from '../elements/DicussionsList';
import DiscussionsItem from '../elements/DiscussionItem';
import { IDiscussion } from 'root/@types/Discussions';
import useInput from 'hooks/useInput';
import Content from 'components/chat/elements/Content';
import Hat from 'components/chat/elements/Hat';
import Input from 'ui/@form/Input/Input';
import Magnifier from 'ui/SVG/Magnifier';
import styles from '../styles/DiscussionsChat.module.scss';
import Settings from 'components/chat/elements/Settings';
import BookIcon from 'ui/SVG/BookIcon';
import clsx from 'clsx';
import ControlPanel from 'components/chat/elements/ControlPanel';
import Message from 'components/chat/elements/Message';
import Workspace from 'components/chat/elements/Workspace';
import { mockup_messages } from 'root/mockup/messages';
import { useRef, useEffect } from 'react';

interface DiscussionsChatProps {}

const DiscussionsChat: React.FC<DiscussionsChatProps> = () => {
  const [search, setSearch] = useInput('');
  const [text, setText] = useInput<HTMLTextAreaElement>('');
  const listRef = useRef<HTMLUListElement>(null);
  const items = useOutletContext<IDiscussion[]>();
  const { id } = useParams();

  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, []);

  return (
    <div className={styles.root}>
      <div className={styles.left}>
        <Input
          placeholder="Discussions"
          className={styles.search}
          value={search}
          onChange={setSearch}
          icon={<Magnifier className={styles.searchIcon} />}
        />
        <DiscussionsList className={styles.list}>
          {items.map((item) => (
            <DiscussionsItem data={item} key={item.id} active={item.id === id} minimum />
          ))}
        </DiscussionsList>
      </div>
      <div className={styles.right}>
        <Content className={styles.chat}>
          <Hat className={styles.hat}>
            <div className={styles.hatInfo}>
              <BookIcon className={styles.hatIcon} />
              <p className={styles.hatName}>Fitness app Project</p>
            </div>
            <Settings>
              <Settings.Item
                icon="/img/icons/off-notifications.svg"
                title="Turn off notifications"
              />
              <Settings.Item
                icon="/img/icons/change-colors.svg"
                title="Change colors"
              />
              <Settings.Item
                icon="/img/icons/view-attachments.svg"
                title="View Attachments"
              />
              <Settings.Item
                icon="/img/icons/delete-history.svg"
                title="Delete history"
              />
            </Settings>
          </Hat>
            <Workspace className={styles.workspace}>
              <ul className={clsx(styles.messages, 'orange-scrollbar')} ref={listRef}>
                {mockup_messages.map((message, id, arr) => (
                  <Message
                    showAvatar
                    key={message.id}
                    me={message.id === '2'}
                    data={message}
                  />
                ))}
              </ul>
              <ControlPanel className={styles.panel} value={text} onChange={setText} />
            </Workspace>
        </Content>
      </div>
    </div>
  );
};

export default DiscussionsChat;
