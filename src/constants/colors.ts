import { TaskStatus } from 'types/Project';

const colors = {
  green: '#B2FFC3',
  blue: '#AED4FF',
  lavender: '#DDC3F5',
  orange: '#FDC087',
  yellow: '#FFE78C',
  gray: '#DEDEDE',
  darkGray: '#52585E',
  white: '#F9F9F9',
  black: '#2B2E31',
  skeletonBackground: '#333333',
  skeletonForeground: '#666666',
};

export const task_colors = {
  [TaskStatus.NOT_STARTED]: "#FDC087",
  [TaskStatus.IN_WORK]: "#DDC3F5",
  [TaskStatus.REVIEW]: "#AED4FF",
  [TaskStatus.DONE]: "#B2FFC3"
}

export default colors;
