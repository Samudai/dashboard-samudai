import colors from '@/constants/color.json';
import { chartSvgIcons } from '@ui/SVG/groups/ChartSVG';

export const chartPeriod = [
  { name: '1W', value: 7 },
  { name: '1M', value: 31 },
  { name: '1Y', value: 365 },
];

export const chartTabs = [
  {
    type: 'chart-users',
    name: 'Daily Active users',
    icon: chartSvgIcons.users,
    color: colors.blue,
    gradient: [
      {offset: 0, color: "rgba(174, 212, 255, .5)"},
      {offset: 0.8625, color: "rgba(31, 33, 35, 0)"},
    ],
    value: '122',
  },
  {
    type: 'chart-contributors',
    name: 'Active contributors',
    icon: chartSvgIcons.contributors,
    color: colors.orange,
    gradient: [
      {offset: 0, color: "rgba(253, 192, 135, .5)"},
      {offset: 0.8625, color: "rgba(31, 33, 35, 0)"},
    ],
    value: '57',
  },
  {
    type: 'chart-tokens',
    name: 'Owners tokens',
    icon: chartSvgIcons.tokens,
    color: colors.lavender,
    gradient: [
      {offset: 0, color: "rgba(221, 195, 245, .5)"},
      {offset: 0.8625, color: "rgba(31, 33, 35, 0)"},
    ],
    value: '90',
  },
  {
    type: 'chart-total-amount',
    name: 'Total amount',
    icon: chartSvgIcons.totalAmount,
    color: colors.yellow,
    gradient: [
      {offset: 0, color: "rgba(255, 231, 140, .5)"},
      {offset: 0.8625, color: "rgba(31, 33, 35, 0)"},
    ],
    value: '$500,236.00',
  },
  {
    type: 'chart-expected-income',
    name: 'Expected income',
    icon: chartSvgIcons.expectedIncome,
    color: colors.green,
    gradient: [
      {offset: 0, color: "rgba(178, 255, 195, .5)"},
      {offset: 0.8625, color: "rgba(31, 33, 35, 0)"},
    ],
    value: '$122,236.00',
  },
];
