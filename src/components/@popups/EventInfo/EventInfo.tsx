import Popup from '../components/Popup/Popup';
import PopupBox from '../components/PopupBox/PopupBox';
import dayjs from 'dayjs';
import { IEvent } from 'root/@types/Event';
import { selectPopups, toggleEventInfo } from 'store/features/popup/slice';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { ModalTitle } from 'components/@signup/elements';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import CameraIcon from 'ui/SVG/CameraIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import LinkIcon from 'ui/SVG/LinkIcon';
import LocationIcon from 'ui/SVG/LocationIcon';
import NoteIcon from 'ui/SVG/NoteIcon';
import ProfileUsersIcon from 'ui/SVG/ProfileUsersIcon';
import './EventInfo.scss';

const EventInfo: React.FC<{ event: IEvent }> = ({ event }) => {
  const { eventInfo } = useTypedSelector(selectPopups);
  const dispatch = useTypedDispatch();

  const handleClose = () => {
    dispatch(toggleEventInfo(false));
  };

  const diff = +event.time_to.split(':')[0] - +event.time_from.split(':')[0];

  return (
    <PopupBox className="event-info" active={eventInfo} onClose={handleClose}>
      <Popup className="event-info__popup">
        <ModalTitle
          className="event-info__title"
          icon="/img/icons/wall-clock.png"
          title={event.title}
        />
        <ul className="event-info__list">
          <li className="event-info__item">
            <div className="event-info__icon">
              <LocationIcon />
            </div>
            <div className="event-info__value">
              <p className="event-info__text">{event.location}</p>
            </div>
          </li>

          <li className="event-info__item">
            <div className="event-info__icon">
              <CameraIcon />
            </div>
            <div className="event-info__value">
              <a
                href={event.link}
                target="_blank"
                className="event-info__link"
                rel="noreferrer"
              >
                <p>
                  Join <span>{event.location}</span>
                </p>
                <LinkIcon />
              </a>
            </div>
          </li>

          <li className="event-info__item">
            <div className="event-info__icon">
              <CalendarIcon />
            </div>
            <div className="event-info__value">
              <p className="event-info__text">
                {dayjs(event.date).format('ddd, MM, YYYY')}
              </p>
            </div>
          </li>

          <li className="event-info__item">
            <div className="event-info__icon">
              <ClockIcon />
            </div>
            <div className="event-info__value">
              <p className="event-info__text">
                {event.time_from} - {event.time_to} AM ({diff} hours)
              </p>
            </div>
          </li>

          <li className="event-info__item --members">
            <div className="event-info__icon">
              <ProfileUsersIcon />
            </div>
            <div className="event-info__value">
              <ul className="event-info__members">
                {event.members.map((member) => (
                  <li className="event-info__members-item" key={member.id}>
                    <div className="event-info__members-img">
                      <img src={member.avatar} alt="avatar" />
                    </div>
                    <p className="event-info__members-id">@{member.id}</p>
                  </li>
                ))}
              </ul>
            </div>
          </li>

          <li className="event-info__item --description">
            <div className="event-info__icon">
              <NoteIcon />
            </div>
            <div className="event-info__value">
              <p className="event-info__text">{event.description}</p>
            </div>
          </li>
        </ul>
      </Popup>
    </PopupBox>
  );
};

export default EventInfo;
