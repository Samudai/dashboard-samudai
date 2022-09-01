import { CalendarProjects } from '../utils/types';
import dayjs from 'dayjs';
import { getCells } from 'utils/calendar';
import CellItem from './CellItem';
import '../styles/Cells.scss';

interface MeetingCalendarCellsProps {
  date: dayjs.Dayjs;
  currentProjects: CalendarProjects;
}

const Cells: React.FC<MeetingCalendarCellsProps> = ({
  date,
  currentProjects,
}) => {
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
