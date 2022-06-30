import React, { useEffect, useState } from 'react';
import cn from 'classnames';
import { useSelector, useDispatch } from 'react-redux';
import { getChartState } from '@/store/widgetFeatures/selectors';
import { fetchChart } from '@/store/widgetFeatures/chart/chartAsync';
import { chartTabs, chartPeriod } from '@/data/chart';
import ChartSVG, { chartSvgIcons } from '@ui/SVG/groups/ChartSVG';
import { clearChartData } from '@/store/widgetFeatures/chart/chartSlice';
import Block from '@components/Block/Block';
import ChartTab from './ChartTab';
import ChartTooltip from './ChartTooltip';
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
import Line from './types/Line';
import './Chart.scss';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
);

const Chart = (props = {}) => {
  const { data } = useSelector(getChartState);
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState(chartTabs[0]);
  const [activePeriod, setActivePeriod] = useState(chartPeriod[0]);

  const onChangeTab = (tab) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    dispatch(fetchChart(activePeriod.value));
    return () => dispatch(clearChartData());
  }, [activeTab, activePeriod]);

  return (
    <Block {...props} className="chart">
      <Block.Scrollable className="chart__tabs" component="ul">
        {chartTabs.map((tab) => (
          <ChartTab
            {...tab}
            key={tab.type}
            active={tab.type === activeTab.type}
            onChangeTab={onChangeTab}
          />
        ))}
      </Block.Scrollable>
      <Block className="chart__content">
        <Block.Header className={cn("chart__header", activeTab.type)}>
          <div className="chart__header-status">
            <ChartTooltip active payload={[{ value: 15 }]} />
          </div>
          <div className="chart__controls">
            <div className="chart__controls-period">
              {chartPeriod.map((period) => (
                <button
                  className={cn('chart__controls-period-btn', {
                    active: period.value === activePeriod.value,
                  })}
                  onClick={setActivePeriod.bind(null, period)}
                  key={period.name}
                >
                  <span>{period.name}</span>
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
            values={data }
            showCount={activePeriod.value}
            gradient={activeTab.gradient}
            color={activeTab.color}
          />
        </div>
      </Block>
    </Block>
  );
};

export default Chart;
