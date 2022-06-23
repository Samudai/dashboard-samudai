import React, { useState } from 'react';
import ChartSVG, { chartSvgIcons } from '@ui/SVG/groups/ChartSVG';
import chartData from '@/mockup/chartdata';
import Block from '@components/Block/Block';
import ChartTab from './ChartTab';
import ChartTooltip from './ChartTooltip';
import { ResponsiveContainer, AreaChart, XAxis, YAxis, Tooltip, Area, CartesianGrid } from 'recharts';
import { parseISO, format } from 'date-fns';
import chartValues from './data';
import colors from '@/constants/color.json';
import './Chart.scss';

const chartValueFomatter = (number) => {
  return (number / 1000).toFixed(0) + 'k';
};

const chartDateFormatter = (dateStr) => {
  let date = parseISO(dateStr);
  return format(date, 'MMMM d');
};

const Chart = ({}) => {
  const [activeTab, setActiveTab] = useState(chartData.tabs[0].type);

  const onChangeTab = (tab) => {
    setActiveTab(tab);
  };

  return (
    <Block className="chart">
      <Block.Scrollable className="chart__tabs" component="ul">
        {chartData.tabs.map((tab) => (
          <ChartTab {...tab} key={tab.type} active={tab.type === activeTab} onChangeTab={onChangeTab} /* New Line */ />
        ))}
      </Block.Scrollable>
      <Block className="chart__content">
        <Block.Header className="chart__header">
          <div className="chart__header-status">
            <ChartTooltip />
          </div>
          <div className="chart__controls">
            <div className="chart__controls-period">
              <button className="chart__controls-period-btn active">
                <span>1W</span>
              </button>
              <button className="chart__controls-period-btn">
                <span>1M</span>
              </button>
              <button className="chart__controls-period-btn">
                <span>1Y</span>
              </button>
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
        <ResponsiveContainer width="100%" height="100%" className="chart__el">
          <AreaChart data={chartValues.slice(0, 7)}>
            <defs>
              <linearGradient id="chartFillColor" x1={0} y={0} x2={0} y2={1}>
                <stop stopColor="rgb(174, 212, 255)" stop-opacity="0.35" offset="0%" />
                <stop stopColor="rgb(31, 33, 35)" stop-opacity="0" offset="86.25%" />
              </linearGradient>
            </defs>
            <CartesianGrid stroke={colors.black} vertical={false} />
            <Area type="monotone" dataKey="value" fill="url(#chartFillColor)" strokeWidth={1.5} stroke={colors.blue} />
            <YAxis
              dataKey="value"
              axisLine={false}
              tickLine={false}
              tickFormatter={chartValueFomatter}
              width={20}
              domain={['dataMin']}
            />
            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              domain={['dataMin']}
              tickFormatter={chartDateFormatter}
              padding={{left: 20}}
              tickMargin={10}
            />
            <Tooltip />
          </AreaChart>
        </ResponsiveContainer>
      </Block>
    </Block>
  );
};

export default Chart;
