import dayjs, { Dayjs } from 'dayjs';
export type TimeRangeType = number | string | null | undefined; 

export interface TimeRangeProps {
  from?: number;
  to?: number;
  step?: number;
}

export const parseInputTime = (time: TimeRangeType) => {
  if(time === undefined || time === null) return null;;

  if(typeof time === 'number') {
    let val = (time % 12);
    return val < 10 ? `0${val}:00` : `${val}:00`;
  }

  let val = parseInt(time.split(' ')[0]);

  if(isNaN(val)) return null;;

  return val < 10 ? `0${val}:00` : `${val}:00`;
};

export const parseRangeTime = (time?: TimeRangeType) => {
  if(time === undefined || time === null) return 0;
  let value = parseInt(time.toString());
  if(isNaN(value)) return 0;
  return value === 12 ? value : value % 12; 
}

export const createTime = (hour: number, min?: number) => {
  let hours = hour < 10 ? `0${hour}` : hour;
  let mins = min !== undefined ? min < 10 ? `0${min}` : min : '00';
  return hours + ':' + mins;
}

export const generateTimeRange = (props: TimeRangeProps = {}) => {
  let startTime = props.from || 0;
  let endTime = props.to || 12;
  let step = props.step === undefined || props.step === 0 ? 10 : props.step; 

  if(startTime >= endTime) {
    startTime = endTime - 1;
  }

  let times: Dayjs[] = [];

  let min = 0;

  for(; startTime < endTime; startTime++) {
    while(min < 60) {
      times.push(dayjs().set('h', startTime).set('m', min));
      min += step;
    }
    min = 0;
  }
  
  times.push(dayjs().set('h', startTime).set('m', 0));

  return times;
}