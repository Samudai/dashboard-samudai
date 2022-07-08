import moment from 'moment';

export const isFunction = (fn) => {
  return typeof fn === 'function' && {}.toString.call(fn) === '[object Function]';
};

export const getDays = (currentMonth) => {
  const days = [];
  let startDate = moment(currentMonth).startOf('week');
  for (let i = 0; i < 7; i++) {
    days.push(moment(startDate).add(i, 'w'));
  }
  return days;
};
window.moment = moment;

export const getCells = ({month, selected, onlyMonth}) => {
  const startMonth = moment(month).startOf('month');
  const endMonth = moment(month).endOf('month');
  const startWeek = moment(startMonth).startOf('week');
  const endWeek = moment(endMonth).endOf('week');
  const dateStart = onlyMonth ? startMonth : startWeek;
  const dateEnd = onlyMonth ? endMonth : endWeek;

  let date = dateStart;
  let rows = [];
  let days = [];
  let isCurrentDate = false, 
      isOtherMonth = false,
      isToday = false;
  
  while (date < dateEnd) {
    for (let i = 0; i < 7; i++) {
      if(date > dateEnd) break;
      if(selected) {
        isOtherMonth = moment(date).diff(startMonth, 'M');
        isCurrentDate = !isOtherMonth && moment(date).isSame(selected, 'day');
      }
      isToday = moment(date).isSame(moment(), 'day');
      days.push({ date, isCurrentDate, isOtherMonth, isToday });
      date = moment(date).add(1, 'day');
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
