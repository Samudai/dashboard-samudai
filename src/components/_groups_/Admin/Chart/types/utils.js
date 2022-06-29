import { parseISO, format } from 'date-fns';

export function chartValueFomatter(number) {
  let value = (number / 1000).toFixed(1);
  value = value.split('.');
  return (value[1] === '0' ? value[0] : value.join('.')) + 'k';
}

export function chartDateFormatter(dateStr) {
  let date = parseISO(dateStr);
  return format(date, 'LLL d');
}

export function getGradient(arrColors) {
  if (!Array.isArray(arrColors) || arrColors.length === 0) return;
  const ctx = document.createElement('canvas').getContext('2d');
  let gradient = ctx.createLinearGradient(0, 0, 0, 200);
  arrColors.forEach((objColor) => {
    gradient.addColorStop(objColor.offset, objColor.color);
  });
  return gradient;
}
