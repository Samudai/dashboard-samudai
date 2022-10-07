import { Message } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { IMessage } from 'utils/types/Chat';
import styles from '../styles/Message.module.scss';

interface MessageProps {
  me: boolean;
  data: Message;
  className?: string;
  showAvatar?: boolean;
  innerRef?: (node: HTMLLIElement) => void;
}

const MessageComp: React.FC<MessageProps> = ({
  me,
  data,
  className,
  showAvatar,
  innerRef,
}) => {
  return (
    <li className={clsx(styles.root, me && styles.rootMe, className)}>
      {showAvatar && !me && (
        <div className={styles.avatar}>
          <img src={'/mockup/img/header-avatar.png'} alt="avatar" className="img-cover" />
          <span style={{ color: 'white' }}>{data.sender_id.slice(0, 5)}</span>
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.msg}>
          {/* Replies */}
          {/* {data?.reply.map((msg) => (
            <div key={msg.id} className={styles.reply}>
              <p className={styles.replyName}>{msg.user.fullname}</p>
              <p className={styles.replyText}>
                {msg.text !== '' ? msg.text : msg.attachments.length + 'file(s)'}
              </p>
            </div>
          ))} */}
          {/* Text */}
          <p className={styles.msgText}>{data.content}</p>
          {/* Attachments */}

          <ul className={styles.attachments}>
            {!!data.attachment_link && (
              <li className={styles.attachmentsItem} key={data.attachment_link}>
                <div className={styles.attachmentsItemContent}>
                  <div className={styles.attachmentsItemImg}>
                    <img src={data.attachment_link} alt="file" />
                  </div>
                  <p className={styles.attachmentsItemName}>{data.attachment_link}</p>
                </div>
              </li>
            )}
          </ul>
        </div>
        <div className={styles.foot}>
          {/* {me && (data.readed || true) && (
            <img src="/img/icons/mark-read.svg" alt="read" className={styles.footMark} />
          )} */}
          <p className={styles.footTime}>{dayjs(data.created_at).format('HH:mm A')}</p>
        </div>
      </div>
    </li>
  );
};

export default MessageComp;
