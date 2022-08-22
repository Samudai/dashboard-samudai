import { useEffect, useState } from 'react';
import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import axios from 'axios';
import dayjs from 'dayjs';
import { IEvent } from 'root/@types/Event';
import { selectPopups, toggleEventCreate, toggleEvents } from 'store/features/popup/slice';
import useRequest from 'hooks/useRequest';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import EventList from 'components/EventList/EventList';
import EventsSchedule from 'components/EventsSchedule/EventsSchedule';
import Button from 'ui/Button/Button';
import NavButton from 'ui/NavButton/NavButton';
import PlusIcon from 'ui/SVG/PlusIcon';
import './EventPopup.scss';

const EventPopup: React.FC = () => {
  const dispatch = useTypedDispatch();
  const { events: eventsActive } = useTypedSelector(selectPopups);
  const [month, setMonth] = useState<dayjs.Dayjs>(dayjs);
  const [events, setEvents] = useState<IEvent[]>([]);

  const [fetchEvents] = useRequest(async () => {
    const { data } = await axios.get<IEvent[]>('/mockup/user/events.json');
    setEvents(data);
  });

  const isCurrentMonth = month.isSame(dayjs(), 'M');

  const handleOpenCreatePopup = () => {
    dispatch(toggleEventCreate(true))
  };

  const handleClose = () => {
    dispatch(toggleEvents(false));
  };

  const handlePrevMonth = () => {
    if (!isCurrentMonth) {
      setMonth(month.subtract(1, 'M'));
    }
  };

  const handleNextMonth = () => {
    setMonth(month.add(1, 'M'));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <PopupBox className="events-popup" active={eventsActive} onClose={handleClose}>
      <Popup className="events-popup__popup" onClose={handleClose}>
        {/* Header */}
        <header className="events-popup__header">
          <h2 className="events-popup__header-title">Schedule</h2>
          <div className="events-popup__header-controls">
            <NavButton onClick={handlePrevMonth} disabled={isCurrentMonth} />
            <p className="events-popup__header-date">
              <span>{month.format('MMM')}</span> {month.format('YYYY')}
            </p>
            <NavButton onClick={handleNextMonth} variant="next" />
          </div>
          <Button className="events-popup__header-btn" onClick={handleOpenCreatePopup}>
            <PlusIcon />
            <span>Add Event</span>
          </Button>
        </header>
        {/* Body */}
        <div className="events-popup__body">
          <div className="events-popup__body-left">
            <EventsSchedule
              events={events}
              month={month}
            />
          </div>
          <div className="events-popup__body-right">
            <h3 className="events-popup__body-title">Upcoming Events</h3>
            <EventList className="events-popup__events" events={events} />
          </div>
        </div>
      </Popup>
    </PopupBox>
  );
};

export default EventPopup;
