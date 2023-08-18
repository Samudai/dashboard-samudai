import { useMemo } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import styles from '../styles/Message.module.scss';
import { FileMessage, MessageType, UserMessage } from '@sendbird/chat/message';

type CommonMessage = FileMessage | UserMessage;

interface Member {
  userId: string;
  name: string;
  image: string;
}

interface SendBirdMessageProps {
  me: boolean;
  message: CommonMessage;
  members: Member[];
  className?: string;
  showAvatar?: boolean;
  updateMessage?: any;
  deleteMessage?: any;
}


function getOrdinalIndicator(day: number) {
  if (day >= 11 && day <= 13) {
    return 'th';
  }
  switch (day % 10) {
    case 1:
      return 'st';
    case 2:
      return 'nd';
    case 3:
      return 'rd';
    default:
      return 'th';
  }
}

const SendBirdMessageComp: React.FC<SendBirdMessageProps> = ({
  me,
  message,
  className,
  showAvatar,
  members,
  updateMessage,
  deleteMessage
}) => {

  const getInfo = useMemo(() => {
    return members.find(member => member.userId === message.sender.userId)
  }, [members, message])

  const ordinalIndicator = getOrdinalIndicator(dayjs(message.createdAt).date());
  
  return (
    <li className={clsx(styles.root, me && styles.rootMe, className)}>
      {showAvatar && !me && (
        <div className={styles.avatar}>
          <img
            src={getInfo?.image || '/img/icons/user-4.png'}
            alt="avatar"
            className="img-cover"
            style={{ maxHeight: '44px', maxWidth: '44px' }}
          />
          <span style={{ color: 'white' }}>{''}</span>
        </div>
      )}
      <div className={styles.body}>
        {message.messageType === MessageType.USER && (
          <div className={styles.msg}>
            <p className={styles.msgText}>{(message as UserMessage).message}</p>
          </div>
        )}
        {message.messageType === MessageType.FILE && (
          <div style={{ width: '300px' }}>
            <img
              src={(message as FileMessage).url}
              alt="img"
              className="img-cover"
              />
          </div>
        )}
        <div className={styles.foot}>
          <p className={styles.footTime}>{dayjs(message.createdAt).format(`D[${ordinalIndicator}] MMM, HH:mm A`)}</p>
        </div>
      </div>
    </li>
  );
};

export default SendBirdMessageComp;