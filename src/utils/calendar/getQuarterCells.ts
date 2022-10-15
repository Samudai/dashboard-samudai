import { Dayjs } from "dayjs";

interface QuarterCells {
  month: Dayjs;
}

export interface QuarterCellOutput {
  date: Dayjs;
  detail: {
    is_today: boolean;
  }
}

export function getQuarterCells({ month }: QuarterCells) {
  let startDate = month.startOf('quarter');
  let endDate = month.endOf('quarter');
  let monthItems: QuarterCellOutput[][] = [];

  let curMonth = startDate;

  while(curMonth < endDate) {
    let date = curMonth.startOf('M');
    let dayItems: QuarterCellOutput[] = [];

    while(date < curMonth.endOf('M')) {
      let is_today = month.isSame(date, 'd');

      dayItems.push({
        date,
        detail: {
          is_today
        }
      });
      date = date.add(1, 'd');
    }

    monthItems.push(dayItems);
    curMonth = curMonth.add(1, 'M');
  }

  return monthItems;
}