import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { IEvent } from 'types/Event';
import Block from 'components/Block/Block';
import { groupByDay } from 'utils/sortByDate';
import EventListItem from './EventListItem';
import './EventList.scss';
import { useTypedDispatch } from 'hooks/useStore';
import EventInfo from 'components/@popups/EventInfo/EventInfo';
import { toggleEventInfo } from 'store/features/popup/slice';

(window as any).dj = dayjs;

interface EventListProps {
  events: IEvent[];
  className?: string;
}

const EventList: React.FC<EventListProps> = ({ events, className }) => {
  const dispatch = useTypedDispatch();
  const listRef = useRef<HTMLUListElement>(null);
  const [overflow, setOverflow] = useState<boolean>(false);
  const [showEvent, setShowEvent] = useState<IEvent | null>(events[0]);

  const list = groupByDay(events, 'date', 'DESC');

  const handleShowEvent = (item: IEvent) => {
    dispatch(toggleEventInfo(true));
    setShowEvent(item);
  };

  useEffect(() => {
    const scrollbarPadding = listRef.current
      ? listRef.current.offsetHeight < listRef.current.scrollHeight
      : false;

    setOverflow(scrollbarPadding);
  });

  useEffect(() => {
    if(!showEvent) {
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
        <EventInfo event={showEvent} />
      )}
    </React.Fragment>
  );
};

export default EventList;
