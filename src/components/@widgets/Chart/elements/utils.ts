import moment, { MomentInput } from 'moment';
import { ChartGradientType } from '../types';

export function chartValueFomatter(number: number): string {
  let value = (number / 1000).toFixed(1);
  let [output, decimal] = value.split('.');

  if (decimal === '0') {
    return output === '0' ? output : output + 'k';
  }

  return `${output}.${decimal}k`;
}

export function chartDateFormatter(date: MomentInput) {
  return moment(date).format('MMM D');
}

export function getGradient(arrColors: ChartGradientType[]) {
  const ctx = document.createElement('canvas').getContext('2d');
  if (ctx) {
    let gradient = ctx.createLinearGradient(0, 0, 0, 200);
    arrColors.forEach((objColor) => {
      gradient.addColorStop(objColor.offset, objColor.color);
    });
    return gradient;
  }
}
