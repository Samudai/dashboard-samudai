import moment, { MomentInput } from 'moment';
import { ChartGradientType } from '../types';

export function chartValueFomatter(number: number) {
  let value = (number / 1000).toFixed(1);
  let valueStr = value.split('.');
  return (valueStr[1] === '0' ? valueStr[0] : valueStr.join('.')) + 'k';
}

export function chartDateFormatter(date: MomentInput) {
  return moment(date).format('MMM D');
}

export function getGradient(arrColors: ChartGradientType[]) {
  if (!Array.isArray(arrColors) || arrColors.length === 0) return;
  const ctx = document.createElement('canvas').getContext('2d');
  if (ctx) {
    let gradient = ctx.createLinearGradient(0, 0, 0, 200);
    arrColors.forEach((objColor) => {
      gradient.addColorStop(objColor.offset, objColor.color);
    });
    return gradient;
  }
}
