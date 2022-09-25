import clsx from 'clsx';
import React from 'react';
import { IEvent } from 'utils/types/Event';
import CameraIcon from 'ui/SVG/CameraIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import styles from '../styles/EventItem.module.scss';

interface EventItemProps {
  item: IEvent;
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
          <h4 className={styles.title}>{item.title}</h4>
          <div className={styles.info}>
            <div className={clsx(styles.infoItem, styles.infoItemMeeting)}>
              <div className={styles.infoIcon}>
                <CameraIcon />
              </div>
              <p className={styles.infoName}>
                {item.location}
              </p>
            </div>
            <div className={clsx(styles.infoItem, styles.infoItemStart)}>
              <div className={styles.infoIcon}>
                <ClockIcon />
              </div>
              <p className={styles.infoName}>
                {item.time_from} <span>am</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default EventItem;
