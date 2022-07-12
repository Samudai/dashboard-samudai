import { useEffect, useState } from 'react';
import clsx from 'clsx';
import axios from 'axios';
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
import { ChartTabType, ChartPeriodType } from './types';
import { chartTabs, chartPeriod } from './components/settings';
import Block from '@components/Block/Block';
import ChartTab from './ChartTab';
import ChartTooltip from './ChartTooltip';
import Line from './components/Line';
import './Chart.scss';
import ChartIcons from '@ui/SVG/chart';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
);

const Chart = () => {
  const [data, setData] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<ChartTabType>(chartTabs[0]);
  const [activePeriod, setActivePeriod] = useState<ChartPeriodType>(chartPeriod[0]);

  const onChangeTab = (tab: ChartTabType) => {
    setActiveTab(tab);
  };

  const fetchData = async (period: number = 7) => {
    const { data } = await axios.get<any[]>('/mockup/chart.json');
    setData(data.slice(0, period));
  };

  useEffect(() => {
    fetchData(activePeriod.value);
  }, [activeTab, activePeriod]);

  return (
    <Block className="chart">
      <Block.Scrollable className="chart__tabs" component="ul">
        {chartTabs.map((tab) => (
          <ChartTab
            tab={tab}
            key={tab.type}
            active={tab.type === activeTab.type}
            onChangeTab={onChangeTab}
          />
        ))}
      </Block.Scrollable>
      <Block className="chart__content">
        <Block.Header className={clsx('chart__header', activeTab.type)}>
          <div className="chart__header-status">
            <ChartTooltip active payload={[{ value: 15 }]} />
          </div>
          <div className="chart__controls">
            <div className="chart__controls-period">
              {chartPeriod.map((period) => (
                <button
                  className={clsx('chart__controls-period-btn', {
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
                <ChartIcons.LineChart />
              </button>
              <button className="chart__controls-type-btn">
                <ChartIcons.BarChart />
              </button>
            </div>
          </div>
        </Block.Header>
        <div className="chart__container">
          <Line
            values={data}
            period={activePeriod}
            tab={activeTab}
          />
        </div>
      </Block>
    </Block>
  );
};

export default Chart;
