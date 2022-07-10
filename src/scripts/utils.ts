import moment, { MomentInput } from 'moment';

export function tryRandomInt(min: number, max: number) {
  return Math.floor(min + Math.random() * (max - min));
}
export function tryRandomFloat(min: number, max: number, fixed?: number) {
  let number = min + Math.random() * (max - min);
  return fixed !== undefined ? number : +number.toFixed(fixed);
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
export function getDayFromMonday(date: MomentInput) {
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
export function getMilliseconds(time) {
  const ms = 1;
  const s = 1000;
  const m = s * 60;
  const h = m * 60;
  const d = h * 24;
  const number = parseInt(time);
  const factor = +(time.match(/[a-z]+/)?.toString() || "ms")
    .replace('ms', ms)
    .replace('s', s)
    .replace('m', m)
    .replace('h', h)
    .replace('d', d);
  
  return number * factor;
}