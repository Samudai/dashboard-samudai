import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { IEvent } from 'types/Event';
import usePopup from 'hooks/usePopup';
import EventInfo from 'components/@popups/EventInfo/EventInfo';
import Block from 'components/Block/Block';
import { groupByDay } from 'utils/sortByDate';
import EventListItem from './EventListItem';
import './EventList.scss';

interface EventListProps {
  events: IEvent[];
  className?: string;
}

const EventList: React.FC<EventListProps> = ({ events, className }) => {
  const eventInfo = usePopup();
  const listRef = useRef<HTMLUListElement>(null);
  const [overflow, setOverflow] = useState<boolean>(false);
  const [showEvent, setShowEvent] = useState<IEvent | null>(events[0]);

  const list = groupByDay(events, 'date', 'DESC');

  const handleShowEvent = (item: IEvent) => {
    eventInfo.open();
    setShowEvent(item);
  };

  useEffect(() => {
    const scrollbarPadding = listRef.current
      ? listRef.current.offsetHeight < listRef.current.scrollHeight
      : false;

    setOverflow(scrollbarPadding);
  });

  useEffect(() => {
    if (!showEvent) {
      setShowEvent(events[0]);
    }
  }, [events]);

  return (
    <React.Fragment>
      <Block className={clsx('event-list', className)}>
        <Block.Scrollable className="event-list__content">
          <ul
            ref={listRef}
            className={clsx('event-list__list orange-scrollbar', {
              '--pd': overflow,
            })}
          >
            {list.map((group) => (
              <li className="event-list__item" key={group.date}>
                <p className="event-list__item-date">
                  {dayjs(group.date).format('DD MMM, YYYY')}
                </p>
                <ul className="event-list__item-list">
                  {group.items.map((item) => (
                    <EventListItem
                      key={item.id}
                      item={item}
                      showDetailEvent={() => handleShowEvent(item)}
                    />
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Block.Scrollable>
      </Block>
      {showEvent && (
        <EventInfo
          active={eventInfo.active}
          onClose={eventInfo.close}
          event={showEvent}
        />
      )}
    </React.Fragment>
  );
};

export default EventList;
