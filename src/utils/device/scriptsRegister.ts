import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import weekday from 'dayjs/plugin/weekday';
import enLocale from 'dayjs/locale/en';

dayjs.extend(relativeTime);
dayjs.extend(weekday);
dayjs.locale('en', { ...enLocale, weekStart: 1  });

(window as any).d = dayjs;