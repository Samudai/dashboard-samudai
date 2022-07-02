import * as dateFns from 'date-fns';
import moment from 'moment';

export function tryRandomInt(min, max) {
  return Math.floor(min + Math.random() * (max - min));
}
export function tryRandomFloat(min, max, fixed) {
  let number = min + Math.random() * (max - min);
  return isNaN(fixed) ? number : +number.toFixed(fixed);
}
export function isFunction(fn) {
  return typeof fn === 'function' && {}.toString.call(fn) === '[object Function]';
}
export function isBool(...args) {
  return [...args].every((arg) => typeof arg === 'boolean');
}
export function isObject(...args) {
  return [...args].every((obj) => ({}.toString.call(obj) === '[object Object]'));
}
export function getDayFromMonday(date) {
  let day = moment(date).weekday();
  return day;
}
export function getActiveWeek(dates, month) {
  let weeks = [];

  dates.forEach(({ date }) => {
    date = new Date(date);
    let isSameMonth = dateFns.isSameYear(date, month) && dateFns.isSameMonth(date, month);

    if (isSameMonth) {
      let dayWeek = getDayFromMonday(date);
      if (!weeks.includes(dayWeek)) {
        weeks.push(dayWeek);
      }
    }
  });

  return weeks;
}
