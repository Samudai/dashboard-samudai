import React from 'react';
import { useParams } from 'react-router-dom';
import { DiscussionEnums } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { clear } from 'console';
import { Picker } from 'emoji-mart';
import { useCreateMessageMutation } from 'store/services/Discussion/discussion';
import TextArea from 'ui/@form/TextArea/TextArea';
import styles from '../styles/ControlPanel.module.scss';

interface ControlPanelProps {
  className?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  clear?: () => void;
  fetch?: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  className,
  value,
  onChange,
  clear,
  fetch,
}) => {
  const [createMessage] = useCreateMessageMutation();
  const locaData = localStorage.getItem('signUp');
  const member_id = locaData ? JSON.parse(locaData).member_id : '';
  const { id } = useParams();

  const handleSend = () => {
    const payload = {
      message: {
        discussion_id: id!,
        type: !!value
          ? DiscussionEnums.MessageType.TEXT
          : DiscussionEnums.MessageType.FILE,
        content: value,
        sender_id: member_id,
        attachment_link: null,
        metadata: {},
      },
    };
    createMessage(payload)
      .unwrap()
      .then((res) => {
        console.log(res);
        fetch && fetch();
      })
      .catch((err) => {
        console.error(err);
      });
    clear && clear?.();
  };
  return (
    <div className={clsx(styles.root, className)}>
      <TextArea
        className={styles.input}
        value={value}
        onChange={onChange}
        placeholder="Type message..."
      />
      <div className={styles.control}>
        <button className={styles.controlItem}>
          <img src="/img/icons/chat-smile.svg" alt="icon" />
        </button>
        <button className={styles.controlItem}>
          <img src="/img/icons/chat-link.svg" alt="icon" />
        </button>
        <button className={styles.controlItem}>
          <img src="/img/icons/chat-image.svg" alt="icon" />
        </button>
        <button className={styles.controlItem}>
          <img src="/img/icons/chat-file.svg" alt="icon" />
        </button>
        <button
          className={clsx(styles.controlItem, styles.controlItemSend)}
          onClick={handleSend}
        >
          <img src="/img/icons/chat-send.svg" alt="icon" />
        </button>
      </div>
      {/* <Picker /> */}
    </div>
  );
};

export default ControlPanel;
