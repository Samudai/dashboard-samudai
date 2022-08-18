import dayjs from 'dayjs';

interface DataBaseProps {
  date?: string;
  created_at?: string;
  updated_at?: string;
}

type OrderByType = 'ASC' | 'DESC';

export function groupByDay<T extends DataBaseProps, K extends keyof DataBaseProps>(
  data: T[],
  sortProp: K,
  orderBy?: OrderByType
) {
  const result: Record<string, T[]> = {};
  const order = orderBy ? (orderBy === 'ASC' ? 1 : -1) : 1;

  for (let item of data) {
    const format = dayjs(item[sortProp]).format('YYYY-MM-DD');

    if (format in result) {
      result[format].push(item);
    } else {
      result[format] = [item];
    }
  }

  return Object.entries(result).sort(([a], [b]) =>
    dayjs(a).isAfter(b) ? 1 * order : 1 * -order
  );
}
