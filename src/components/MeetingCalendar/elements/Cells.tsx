import { useState } from 'react';
import { CalendarProjects } from '../utils/types';
import dayjs, { Dayjs } from 'dayjs';
import { getCells } from 'utils/calendar';
import CellItem from './CellItem';
import Tooltip from './Tooltip';
import '../styles/Cells.scss';

interface MeetingCalendarCellsProps {
  date: dayjs.Dayjs;
  currentProjects: any;
}

const Cells: React.FC<MeetingCalendarCellsProps> = ({ date, currentProjects }) => {
  // console.log('calendar data', currentProjects);
  // const [activeTooltip, setActiveTooltip] = useState(false);
  // const [data, setData] = useState<Dayjs | null>(null);
  /* 
      [data, setData] field 
      These fields are for monitoring the prompt to appear when assigned to an active day.
      You can change your data, respectively, alse you will need to change in:
      - ./CellItem
      - ./Tooltip
  */

  return (
    <div className="meetings-calendar-cells">
      {/* <Tooltip active={activeTooltip} data={data} /> */}
      {getCells({ month: date }).map((row, rowId) => (
        <ul className="meeting-calendar__row" key={rowId}>
          {row.map((col, colId) => (
            <CellItem
              {...col}
              currentProjects={currentProjects}
              isToday={col.detail.is_today}
              key={colId}
              // setActiveTooltip={setActiveTooltip}
              // setTooltipData={setData}
            />
          ))}
        </ul>
      ))}
    </div>
  );
};

export default Cells;
