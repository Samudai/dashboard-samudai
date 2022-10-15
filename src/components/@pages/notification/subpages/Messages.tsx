import { NfItem } from 'components/notifications/elements';
import NfMessage from 'components/notifications/items/NfMessage';
import React from 'react';
import styles from '../styles/Messages.module.scss';

interface MessagesProps {}

const Messages: React.FC<MessagesProps> = (props) => {
  return <React.Fragment>
    <NfItem type="actions">
      <NfMessage />
    </NfItem>
    <NfItem type="actions">
      <NfMessage />
    </NfItem>
    <NfItem type="actions">
      <NfMessage />
    </NfItem>
    <NfItem type="actions">
      <NfMessage />
    </NfItem>
  </React.Fragment>;
};

export default Messages;
