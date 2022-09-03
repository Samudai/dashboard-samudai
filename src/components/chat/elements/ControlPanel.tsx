import React from 'react';
import clsx from 'clsx';
import TextArea from 'ui/@form/TextArea/TextArea';
import styles from '../styles/ControlPanel.module.scss';
import { Picker } from 'emoji-mart';
import 'emoji-mart/css/emoji-mart.css'

interface ControlPanelProps {
  className?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ className, value, onChange }) => {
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
        <button className={clsx(styles.controlItem, styles.controlItemSend)}>
          <img src="/img/icons/chat-send.svg" alt="icon" />
        </button>
      </div>
      {/* <Picker /> */}
    </div>
  );
};

export default ControlPanel;
