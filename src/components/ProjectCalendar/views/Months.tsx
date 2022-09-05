import { Dayjs } from 'dayjs';
import React from 'react';
import { IProject } from 'root/@types/Project';
import { CalendarHandlerScroll } from '../ProjectCalendar';
import styles from '../styles/Months.module.scss';

interface MonthsProps {
  projects: IProject[];
  month: Dayjs;
  handleScroll: CalendarHandlerScroll;
}

const Months: React.FC<MonthsProps> = ({ month, projects }) => {

  return (
    <React.Fragment>
    </React.Fragment>
  );
};

export default Months;
