import React from 'react';
import { IEvent } from 'types/Event';
import CameraIcon from 'ui/SVG/CameraIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import './EventListItem.scss';

interface EventListItemProps {
  item: IEvent;
  showDetailEvent: () => void;
}

const EventListItem: React.FC<EventListItemProps> = ({ item, showDetailEvent }) => {
  const handleShowEvent = (e: React.MouseEvent<HTMLLIElement>) => {
    showDetailEvent();
  };

  return (
    <li className="event-list-item" onClick={handleShowEvent}>
      <div className="event-list-item__wrapper">
        <div className="event-list-item__content">
          <h4 className="event-list-item__title">{item.title}</h4>
          <div className="event-list-item__info">
            <div className="event-list-item__info-item --meeting">
              <div className="event-list-item__info-icon">
                <CameraIcon />
              </div>
              <p className="event-list-item__info-name">
                {item.location}
              </p>
            </div>
            <div className="event-list-item__info-item --start">
              <div className="event-list-item__info-icon">
                <ClockIcon />
              </div>
              <p className="event-list-item__info-name">
                {item.time_from} <span>am</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default EventListItem;
