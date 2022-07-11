import React from 'react';
import { Moment } from 'moment';
import './Label.scss';

interface LabelProps {
  date: Moment;
}

const Label: React.FC<LabelProps> = ({ date }) => {
  return (
    <p className="meeting-calendar-label">
      <strong>{date.format('MMM')}</strong>{" "}
      <span>{date.format("DD")}</span>
    </p>
  );
};

export default Label;
