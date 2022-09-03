import dayjs from 'dayjs';
import enLocale from 'dayjs/locale/en';
import quarterOfYear from 'dayjs/plugin/quarterOfYear';
import relativeTime from 'dayjs/plugin/relativeTime';
import weekday from 'dayjs/plugin/weekday';

dayjs.extend(relativeTime);
dayjs.extend(weekday);
dayjs.extend(quarterOfYear);
dayjs.locale('en', { ...enLocale, weekStart: 1 });

(window as any).d = dayjs;
