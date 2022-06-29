import colors from '@/constants/color.json';
import { chartValueFomatter } from './utils';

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
