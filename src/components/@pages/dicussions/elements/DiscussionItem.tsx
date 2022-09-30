import React from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { IDiscussion } from 'utils/types/Discussions';
import routes from 'root/router/routes';
import Members from 'ui/Members/Members';
import styles from '../styles/DiscussionItem.module.scss';

interface DiscussionItemProps {
  className?: string;
  data: IDiscussion;
  minimum?: boolean;
  active?: boolean;
}

const DiscussionItem: React.FC<DiscussionItemProps> = ({ data, className, minimum, active }) => {
  return (
    <NavLink
      className={clsx(styles.root, className, minimum && styles.rootMinimum)}
      to={routes.dicussions + '/' + data.id}
      data-active={active}
    >
      <ul className={styles.wrapper}>
        <li className={styles.colTopic}>
          <p className={styles.title}>{data.topic}</p>
          {minimum && (
            <p className={styles.type} data-type={data.type.toLowerCase()}>
              {data.type}s
            </p>
          )}
        </li>
        {!minimum && (
          <React.Fragment>
            <li className={styles.colAuthor}>
              <p className={styles.name}>By</p>
              <div className={styles.authorImg}>
                <img src={data.author.avatar} alt="img" className="img-cover" />
              </div>
              <p className={styles.authorName}>{data.author.fullname}</p>
            </li>
            <li className={styles.colCreated}>
              <p className={styles.name}>{dayjs(data.created_at).fromNow()}</p>
            </li>
            <li className={styles.colType}>
              <p className={styles.type} data-type={data.type.toLowerCase()}>
                {data.type}s
              </p>
            </li>
          </React.Fragment>
        )}
        <li className={styles.colParticipants}>
          <p className={styles.name}>Participants</p>
          <Members
            className={styles.members}
            // users={data.participants.map((m) => m.avatar)}
          />
        </li>
      </ul>
    </NavLink>
  );
};

export default DiscussionItem;
