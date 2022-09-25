import clsx from 'clsx';
import dayjs from 'dayjs';
import { IMessage } from 'utils/types/Chat';
import styles from '../styles/Message.module.scss';

interface MessageProps {
  me: boolean;
  data: IMessage;
  className?: string;
  showAvatar?: boolean;
  innerRef?: (node: HTMLLIElement) => void;
}

const Message: React.FC<MessageProps> = ({ me, data, className, showAvatar, innerRef }) => {
  return (
    <li ref={innerRef} className={clsx(styles.root, me && styles.rootMe, className)}>
      {showAvatar && !me && (
        <div className={styles.avatar}>
          <img src={data.user.avatar} alt="avatar" className='img-cover' />
        </div>
      )}
      <div className={styles.body}>
        <div className={styles.msg}>
          {/* Replies */}
          {data.reply.map((msg) => (
            <div key={msg.id} className={styles.reply}>
              <p className={styles.replyName}>{msg.user.fullname}</p>
              <p className={styles.replyText}>
                {msg.text !== '' ? msg.text : msg.attachments.length + 'file(s)'}
              </p>
            </div>
          ))}
          {/* Text */}
          <p className={styles.msgText}>{data.text}</p>
          {/* Attachments */}
          {data.attachments.length > 0 && (
            <ul className={styles.attachments}>
              {data.attachments.slice(0, 2).map((fl) => (
                <li className={styles.attachmentsItem} key={fl.id}>
                  <div className={styles.attachmentsItemContent}>
                    <div className={styles.attachmentsItemImg}>
                      <img src={fl.url} alt="file" />
                    </div>
                    <p className={styles.attachmentsItemName}>{fl.name}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={styles.foot}>
          {me && (data.readed || true) && (
            <img src="/img/icons/mark-read.svg" alt="read" className={styles.footMark} />
          )}
          <p className={styles.footTime}>{dayjs(data.created_at).format('HH:mm A')}</p>
        </div>
      </div>
    </li>
  );
};

export default Message;
