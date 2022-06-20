import React from 'react';
import CalendarIcon from '@ui/SVG/CalendarIcon';
import ClockIcon from '@ui/SVG/ClockIcon';
import TicketStarIcon from '@ui/SVG/TicketStarIcon';
import colors from '@/constants/color.json';

const ExpectedEventsItem = ({
  idx, event, start_date, start_time, color = colors.lavender, mini
}) => {
  return (
    <li className="expected-events-item">
      <div className="expected-events-item__content" style={{ "--lineColor": mini ? color : colors.lavender}}>
        <div className="expected-events-item__name">
          <p className="expected-events-item__event">{event}</p>
        </div>
        <div className="expected-events-item__dates">
          <div className="expected-events-item__dates-item">
            <CalendarIcon />
            <p className="expected-events-item__date">{start_date}</p>
          </div>
          <div className="expected-events-item__dates-item">
            <ClockIcon />
            <p className="expected-events-item__date">{start_time} <strong>am</strong></p>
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
}

export default ExpectedEventsItem;