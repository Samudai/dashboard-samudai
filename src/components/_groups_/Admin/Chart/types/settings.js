import colors from '@/constants/color.json';
import { chartValueFomatter } from './utils';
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
      { offset: 0, color: 'rgba(174, 212, 255, .5)' },
      { offset: 0.8625, color: 'rgba(31, 33, 35, 0)' },
    ],
    value: '122',
  },
  {
    type: 'chart-contributors',
    name: 'Active contributors',
    icon: chartSvgIcons.contributors,
    color: colors.orange,
    gradient: [
      { offset: 0, color: 'rgba(253, 192, 135, .5)' },
      { offset: 0.8625, color: 'rgba(31, 33, 35, 0)' },
    ],
    value: '57',
  },
  {
    type: 'chart-tokens',
    name: 'Owners tokens',
    icon: chartSvgIcons.tokens,
    color: colors.lavender,
    gradient: [
      { offset: 0, color: 'rgba(221, 195, 245, .5)' },
      { offset: 0.8625, color: 'rgba(31, 33, 35, 0)' },
    ],
    value: '90',
  },
  {
    type: 'chart-total-amount',
    name: 'Total amount',
    icon: chartSvgIcons.totalAmount,
    color: colors.yellow,
    gradient: [
      { offset: 0, color: 'rgba(255, 231, 140, .5)' },
      { offset: 0.8625, color: 'rgba(31, 33, 35, 0)' },
    ],
    value: '$500,236.00',
  },
  {
    type: 'chart-expected-income',
    name: 'Expected income',
    icon: chartSvgIcons.expectedIncome,
    color: colors.green,
    gradient: [
      { offset: 0, color: 'rgba(178, 255, 195, .5)' },
      { offset: 0.8625, color: 'rgba(31, 33, 35, 0)' },
    ],
    value: '$122,236.00',
  },
];

export function getLineOptions({ color }) {
  return {
    responsive: true,
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false,
    },
    plugins: {
      verticalLine: {
        color,
      },
    },
    scales: {
      y: {
        ticks: {
          suggestedMin: 1000,
          stepSize: 1000,
          color: colors.grayDark,
          font: {
            family: 'Lato',
            size: 14,
          },
          callback(value) {
            return chartValueFomatter(value);
          },
        },
        grid: {
          drawBorder: false,
          drawTicks: false,
          borderDash: [4, 2],
          color: colors.black,
          borderWidth: 1,
        },
      },
      x: {
        ticks: {
          color: colors.grayDark,
          maxRotation: 0,
          font: {
            family: 'Lato',
            size: 14,
            lineHeight: 3,
          },
          autoSkipPadding: 20,
        },
        grid: {
          drawOnChartArea: false,
          drawBorder: false,
          drawTicks: false,
        },
      },
    },
  };
}

export const tooltipVerticalLine = {
  id: 'verticalLine',
  afterDraw: (chart, args, options) => {
    const { color } = options;
    if (chart.tooltip?._active?.length) {
      let x = chart.tooltip._active[0].element.x;
      let top = chart.tooltip.caretY + 2;
      let bottom = chart.scales.y.bottom;
      let ctx = chart.ctx;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, bottom);
      ctx.lineTo(x, top);
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 2]);
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.restore();
    }
  },
};
