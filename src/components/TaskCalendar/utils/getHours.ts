import dayjs from 'dayjs';
import { ITask } from 'types/Project';

export const getHours = (task: ITask) => {
  return dayjs().diff(task.created_at, 'hours');
}