import * as dateFns from 'date-fns';
import ruLocale from 'date-fns/locale/ru';

export const isFunction = (fn) => {
  return (
    typeof fn === 'function' &&
      ({}).toString.call(fn) === '[object Function]'
  );
}

export const defaultLocale = { locale: ruLocale };

export const getDays = (currentMonth) => {
  const days = [];
  let startDate = dateFns.startOfWeek(currentMonth, defaultLocale);

  for (let i = 0; i < 7; i++) {
    days.push(dateFns.addDays(startDate, i));
  }

  return days;
};

export const getCells = (currentMonth, selectedDate) => {
  const monthStart = dateFns.startOfMonth(currentMonth);
  const monthEnd = dateFns.endOfMonth(monthStart);
  const startDate = dateFns.startOfWeek(monthStart, defaultLocale);
  const endDate = dateFns.endOfWeek(monthEnd, defaultLocale);

  let date = startDate;
  let rows = [];
  let days = [];

  let isCurrentDate, isOtherMonth;
  while (date <= endDate) {
    for (let i = 0; i < 7; i++) {
      isOtherMonth = !dateFns.isSameMonth(date, monthStart);
      isCurrentDate = !isOtherMonth && dateFns.isSameDay(date, selectedDate);
      days.push({ date, isCurrentDate, isOtherMonth });
      date = dateFns.addDays(date, 1);
    }
    rows.push(days);
    days = [];
  }

  return rows;
};

export const getWeekNames = () => {
  return [
    {
      day: 0,
      name: "Mon"
    },
    {
      day: 1,
      name: "Tue"
    },
    {
      day: 2,
      name: "Wed"
    },
    {
      day: 3,
      name: "Thu"
    },
    {
      day: 4,
      name: "Fri"
    },
    {
      day: 5,
      name: "Sat"
    },
    {
      day: 6,
      name: "Sun"
    },
  ]
}