import colors from '@/constants/color.json';

const itemColors = [
  colors.blue,
  colors.orange,
  colors.green,
  colors.lavender,
  colors.yellow
];

export const getDiscussionCircleBackground = (id) => ({
  backgroundColor: itemColors[id % itemColors.length]
});