import dayjs from 'dayjs';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import ClockIcon from 'ui/SVG/ClockIcon';
import TicketStarIcon from 'ui/SVG/TicketStarIcon';
import '../../styles/ExpectedEventsItem.scss';

const ExpectedEventsItem: React.FC<any> = ({ id, summary, start, start_time }) => {
  return (
    <li className="expected-events-item">
      <div className="expected-events-item__content">
        <div className="expected-events-item__name">
          <p className="expected-events-item__event">{!!summary && summary}</p>
        </div>
        <div className="expected-events-item__dates">
          <div className="expected-events-item__dates-item">
            <CalendarIcon />
            <p className="expected-events-item__date">
              {!!start.dateTime && dayjs(start.dateTime).format('MMM YYYY')}
            </p>
          </div>
          <div className="expected-events-item__dates-item">
            <ClockIcon />
            <p className="expected-events-item__date">
              {!!start.dateTime && dayjs(start.dateTime).format('hh.mm')}
              <strong>{!!start.dateTime && dayjs(start.dateTime).format('a')}</strong>
            </p>
          </div>
        </div>
      </div>
      <div className="expected-events-item__controls">
        <button className="expected-events-item__btn-book">
          <span>Book a ticket</span>
          <TicketStarIcon />
        </button>
      </div>
    </li>
  );
};

export default ExpectedEventsItem;
