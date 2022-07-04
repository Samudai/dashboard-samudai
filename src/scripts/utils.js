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
    let momentDate = moment(date);
    let isSameMonth = momentDate.isSame(month, 'year') && momentDate.isSame(month, 'M');

    if (isSameMonth) {
      let dayWeek = getDayFromMonday(date);
      if (!weeks.includes(dayWeek)) {
        weeks.push(dayWeek);
      }
    }
  });
  return weeks;
}
export function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}