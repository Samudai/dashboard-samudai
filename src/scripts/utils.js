import * as dateFns from 'date-fns';

export const tryRandomInt = (min, max) => {
  return Math.floor(min + Math.random() * (max - min));
}
export const tryRandomFloat = (min, max, fixed) => {
  let number = min + Math.random() * (max - min);
  return isNaN(fixed) ? number : +number.toFixed(fixed);
} 
export const isFunction = (fn) => {
  return (
    typeof fn === 'function' &&
      ({}).toString.call(fn) === '[object Function]'
  );
}
export const isBool = (...args) => {
  return [...args].every(arg => typeof arg === 'boolean');
}
export const getDayFromMonday = (date) => {
  let day = dateFns.getDay(date) - 1;
  if(day === -1) day = 6;

  return day;
}
export const getActiveWeek = (dates, month) => {
  let weeks = [];

  dates.forEach(({date}) => {
    let isSameMonth = dateFns.isSameYear(date, month) && dateFns.isSameMonth(date, month);

    if(isSameMonth) {
      let dayWeek = getDayFromMonday(date);
      
      if(!weeks.includes(dayWeek)) {
        weeks.push(dayWeek);
      }
    }
  });

  return weeks;
}