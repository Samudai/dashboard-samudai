import moment, { MomentInput } from 'moment';

export function tryRandomInt(min: number, max: number) {
  return Math.floor(min + Math.random() * (max - min));
}
export function tryRandomFloat(min: number, max: number, fixed?: number) {
  let number = min + Math.random() * (max - min);
  return fixed !== undefined ? number : +number.toFixed(fixed);
}
export function getDayFromMonday(date: MomentInput) {
  let day = moment(date).weekday();
  return day;
}
export function numberWithCommas(x: string | number) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
export function getMilliseconds(time: string) {
  const ms = 1;
  const s = 1000;
  const m = s * 60;
  const h = m * 60;
  const d = h * 24;
  const number = parseInt(time);
  const factor = +(time.match(/[a-z]+/)?.toString() || "ms")
    .replace('ms', ms.toString())
    .replace('s', s.toString())
    .replace('m', m.toString())
    .replace('h', h.toString())
    .replace('d', d.toString());
  
  return number * factor;
}