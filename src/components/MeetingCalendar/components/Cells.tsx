import { FC } from 'react';
import { Moment } from 'moment';
import { CalendarProjects } from '../types';
import { getCells } from '@components/Calendar/utils';
import CellItem from './CellItem';
import './Cells.scss';

interface MeetingCalendarCellsProps {
  date: Moment;
  currentProjects: CalendarProjects;
}

const Cells: FC<MeetingCalendarCellsProps> = ({ date, currentProjects }) => {
  return (
    <div className="meetings-calendar-cells">
      {getCells({ month: date }).map((row, rowId) => (
        <ul className="meeting-calendar__row" key={rowId}>
          {row.map((col, colId) => (
            <CellItem {...col} currentProjects={currentProjects} key={colId} />
          ))}
        </ul>
      ))}
    </div>
  );
};

export default Cells;
