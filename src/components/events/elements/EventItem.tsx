import React from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { DiscordEvent } from 'store/services/Dashboard/model';
import CameraIcon from 'ui/SVG/CameraIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import { IEvent } from 'utils/types/Event';
import styles from '../styles/EventItem.module.scss';

interface EventItemProps {
  item: DiscordEvent;
  showDetailEvent: () => void;
}

const EventItem: React.FC<EventItemProps> = ({ item, showDetailEvent }) => {
  const handleShowEvent = (e: React.MouseEvent<HTMLLIElement>) => {
    showDetailEvent();
  };

  return (
    <li className={styles.root} onClick={handleShowEvent}>
      <div className={styles.wrapper}>
        <div className={styles.content}>
          <h4 className={styles.title}>{item.name}</h4>
          <div className={styles.info}>
            <div className={clsx(styles.infoItem, styles.infoItemMeeting)}>
              <div className={styles.infoIcon}>
                <CameraIcon />
              </div>
              <p className={styles.infoName}>{item.channel_id}</p>
            </div>
            <div className={clsx(styles.infoItem, styles.infoItemStart)}>
              <div className={styles.infoIcon}>
                <ClockIcon />
              </div>
              <p className={styles.infoName}>
                {!!item.scheduled_start_timestamp &&
                  dayjs(item.scheduled_start_timestamp).format('a')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default EventItem;
