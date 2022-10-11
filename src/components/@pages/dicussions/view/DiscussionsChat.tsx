import { useCallback, useEffect, useRef, useState } from 'react';
import { useOutletContext, useParams } from 'react-router-dom';
import DiscussionsList from '../elements/DicussionsList';
import DiscussionsItem from '../elements/DiscussionItem';
import { Discussion, Message } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { mockup_messages } from 'root/mockup/messages';
import { useLazyGetMessagesQuery } from 'store/services/Discussion/discussion';
import useInput from 'hooks/useInput';
import Content from 'components/chat/elements/Content';
import ControlPanel from 'components/chat/elements/ControlPanel';
import Hat from 'components/chat/elements/Hat';
import MessageComp from 'components/chat/elements/Message';
import Settings from 'components/chat/elements/Settings';
import Workspace from 'components/chat/elements/Workspace';
import Input from 'ui/@form/Input/Input';
import BookIcon from 'ui/SVG/BookIcon';
import Magnifier from 'ui/SVG/Magnifier';
import { IDiscussion } from 'utils/types/Discussions';
import styles from '../styles/DiscussionsChat.module.scss';

interface DiscussionsChatProps {}

const DiscussionsChat: React.FC<DiscussionsChatProps> = () => {
  const [search, setSearch] = useInput('');
  const [text, setText, _, clearText] = useInput<HTMLTextAreaElement>('');
  const listRef = useRef<HTMLUListElement>(null);
  const items = useOutletContext<Discussion[]>();
  const [message, setMessage] = useState<Message[]>([]);
  const { id } = useParams();
  const [fetchMessages, { isSuccess }] = useLazyGetMessagesQuery();

  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, [items.length]);

  const fetch = useCallback(async () => {
    fetchMessages(id!)
      .unwrap()
      .then((res) => {
        if (isSuccess) {
          const reversed = [...res.data]?.reverse();
          console.log('reversed', reversed);
          setMessage(reversed);
        }
      })
      .then(() => {})
      .catch((err) => {
        console.error(err);
      });
  }, [fetchMessages, id, isSuccess, message]);

  useEffect(() => {
    console.log('check');
    fetch();
  }, [id, fetch]);

  const title = items?.find((val) => val.discussion_id === id)?.topic;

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
            <DiscussionsItem
              data={item}
              key={item.discussion_id}
              active={item.discussion_id === id}
              minimum
            />
          ))}
        </DiscussionsList>
      </div>

      <div className={styles.right}>
        <Content className={styles.chat}>
          <Hat className={styles.hat}>
            <div className={styles.hatInfo}>
              <BookIcon className={styles.hatIcon} />
              <p className={styles.hatName}>{title}</p>
            </div>
            <Settings>
              <Settings.Item
                icon="/img/icons/off-notifications.svg"
                title="Turn off notifications"
              />
              <Settings.Item icon="/img/icons/change-colors.svg" title="Change colors" />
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
              {(message || [])?.map((message, id, arr) => (
                <MessageComp
                  showAvatar
                  key={id}
                  me={message.message_id === '1'}
                  data={message}
                />
              ))}
            </ul>
            <ControlPanel
              className={styles.panel}
              value={text}
              onChange={setText}
              clear={clearText}
              fetch={fetch}
            />
          </Workspace>
        </Content>
      </div>
    </div>
  );
};

export default DiscussionsChat;
