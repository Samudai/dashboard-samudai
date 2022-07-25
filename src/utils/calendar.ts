import dayjs from 'dayjs';
interface CalendarCellsProps {
  month: dayjs.ConfigType;
  selected?: dayjs.ConfigType;
  onlyMonth?: boolean;
}

export interface CalendarCell {
  date: dayjs.Dayjs;
  isCurrentDate: boolean;
  isOtherMonth: boolean;
  isToday: boolean;
}

export const getDays = (currentMonth: dayjs.ConfigType) => {
  const days: dayjs.Dayjs[] = [];
  let startDate = dayjs(currentMonth).startOf('week');
  for (let i = 0; i < 7; i++) {
    days.push(startDate.add(i, 'week'));
  }
  return days;
};

export const getCells = ({ month, selected, onlyMonth }: CalendarCellsProps) => {
  const currentMonth = dayjs(month);
  const startMonth = currentMonth.startOf('month');
  const endMonth = currentMonth.endOf('month');
  const startWeek = startMonth.startOf('week');
  const endWeek = endMonth.endOf('week');
  const dateStart = onlyMonth ? startMonth : startWeek;
  const dateEnd = onlyMonth ? endMonth : endWeek;

  let date = dateStart;
  let rows: CalendarCell[][] = [];
  let days: CalendarCell[] = [];
  let isCurrentDate = false,
    isOtherMonth = false,
    isToday = false;

  while (date < dateEnd) {
    for (let i = 0; i < 7; i++) {
      if (date > dateEnd) break;
      isOtherMonth = !date.isSame(startMonth, 'month');
      isToday = date.isSame(dayjs(), 'day');
      if (selected && !isOtherMonth) {
        isCurrentDate = date.isSame(dayjs(selected), 'day'); 
      }
      days.push({ date, isCurrentDate, isOtherMonth, isToday });
      date = date.add(1, 'day');
    }
    rows.push(days);
    days = [];
  }
  return rows;
};

export const getWeekNames = () => {
  return [
    { day: 0, name: 'Mon' },
    { day: 1, name: 'Tue' },
    { day: 2, name: 'Wed' },
    { day: 3, name: 'Thu' },
    { day: 4, name: 'Fri' },
    { day: 5, name: 'Sat' },
    { day: 6, name: 'Sun' },
  ];
};
