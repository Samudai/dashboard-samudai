import { parseISO, format } from 'date-fns';

export const chartValueFomatter = (number) => {
  let value = (number / 1000).toFixed(1);
  value = value.split('.')
  return (value[1] === "0" ? value[0] : value.join(".") ) + 'k';
};

export const chartDateFormatter = (dateStr) => {
  let date = parseISO(dateStr);
  return format(date, 'LLL d');
};
