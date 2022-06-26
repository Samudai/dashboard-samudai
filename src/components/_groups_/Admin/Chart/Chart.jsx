import React, { useState } from 'react';
import cn from 'classnames';
import ChartSVG, { chartSvgIcons } from '@ui/SVG/groups/ChartSVG';
import chartData from '@/mockup/chartdata';
import Block from '@components/Block/Block';
import ChartTab from './ChartTab';
import ChartTooltip from './ChartTooltip';
// import { ResponsiveContainer, AreaChart, XAxis, YAxis, Tooltip, Area, CartesianGrid } from 'recharts';
import { chartValueFomatter, chartDateFormatter } from './chartHelpers';
import chartValues from './data';
import colors from '@/constants/color.json';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import './Chart.scss';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Filler);

const showCountData = [
  { name: '1W', value: 7 },
  { name: '1M', value: 31 },
  { name: '1Y', value: 365 },
];

function gradient(s) {
  const ctx = document.createElement('canvas').getContext('2d');
  let gradient = ctx.createLinearGradient(0, 0, 0, 200);
  gradient.addColorStop(0, 'rgba(174, 212, 255, .5)');
  gradient.addColorStop(0.8625, 'rgba(31, 33, 35, 0)');

  return gradient;
}

const Chart = (props = {}) => {
  const {mini, className, ...restProps} = props;
  const [activeTab, setActiveTab] = useState(chartData.tabs[0].type);
  const [showCount, setShowCount] = useState(showCountData[1].value);

  const onChangeTab = (tab) => {
    setActiveTab(tab);
  };

  return (
    <Block {...restProps} className={cn("chart", className)}>
      <Block.Scrollable className="chart__tabs" component="ul">
        {chartData.tabs.map((tab) => (
          <ChartTab
            {...tab}
            key={tab.type}
            active={tab.type === activeTab}
            onChangeTab={onChangeTab}
          />
        ))}
      </Block.Scrollable>
      <Block className="chart__content">
        <Block.Header className="chart__header">
          <div className="chart__header-status">
            <ChartTooltip active payload={[{ value: 15 }]} />
          </div>
          <div className="chart__controls">
            <div className="chart__controls-period">
              {showCountData.map(({ name, value }) => (
                <button
                  className={cn('chart__controls-period-btn', { active: value === showCount })}
                  onClick={() => setShowCount(value)}
                  key={name}
                >
                  <span>{name}</span>
                </button>
              ))}
            </div>
            <div className="chart__controls-type">
              <button className="chart__controls-type-btn active">
                <ChartSVG icon={chartSvgIcons.lineChart} />
              </button>
              <button className="chart__controls-type-btn">
                <ChartSVG icon={chartSvgIcons.barChart} />
              </button>
            </div>
          </div>
        </Block.Header>
        <div className="chart__container">
          <Line
            data={{
              labels: chartValues.slice(0, showCount).map(({ date }) => chartDateFormatter(date)),
              datasets: [
                {
                  cubicInterpolationMode: 'monotone',
                  data: chartValues.slice(0, showCount).map(({ value }) => value),
                  borderColor: 'rgb(53, 162, 235)',
                  borderWidth: 2,
                  fill: true,
                  backgroundColor: gradient,
                  pointRadius: 0,
                  pointHoverRadius: 0
                },
              ],
            }}
            options={{
              responsive: true,
              interaction: {
                mode: 'nearest',
                axis: 'x',
                intersect: false,
              },
              scales: {
                y: {
                  ticks: {
                    beginAtZero: false,
                    stepSize: 1000,
                    color: colors.darkGray,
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
                    color: colors.darkGray,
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
            }}
            plugins={[
              {
                afterDraw: (chart) => {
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
                    ctx.setLineDash([5,2])
                    ctx.strokeStyle = '#AED4FF';
                    ctx.stroke();
                    ctx.restore();
                  }
                },
              },
            ]}
          />
        </div>
      </Block>
    </Block>
  );
};

export default Chart;
