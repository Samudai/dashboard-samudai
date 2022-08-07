import { useEffect, useState } from 'react';
import ChartSkeleton from './partials/ChartSkeleton/ChartSkeleton';
import TabsSkeleton from './partials/ChartSkeleton/TabsSkeleton';
import Line from './partials/Line';
import { chartPeriod, chartTabs } from './partials/settings';
import axios from 'axios';
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LineElement,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js';
import clsx from 'clsx';
import useRequest from 'hooks/useRequest';
import ChartIcons from 'ui/SVG/chart';
import ChartTab from './ChartTab';
import ChartTooltip from './ChartTooltip';
import { ChartPeriodType, ChartTabType } from './types';
import './Chart.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler
);

const Chart: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<ChartTabType>(chartTabs[0]);
  const [activePeriod, setActivePeriod] = useState<ChartPeriodType>(
    chartPeriod[0]
  );
  const [fetchData, loading] = useRequest(async function (period: number) {
    const { data } = await axios.get<any[]>('/mockup/chart.json');
    setData(data.slice(0, period));
  });

  const onChangeTab = (tab: ChartTabType) => {
    setActiveTab(tab);
  };

  useEffect(() => {
    fetchData(activePeriod.value);
  }, [activeTab, activePeriod]);

  return (
    <Block className="chart">
      <Skeleton
        className="chart__tabs"
        component="ul"
        loading={loading}
        skeleton={<TabsSkeleton />}
      >
        {chartTabs.map((tab) => (
          <ChartTab
            tab={tab}
            key={tab.type}
            active={tab.type === activeTab.type}
            onChangeTab={onChangeTab}
          />
        ))}
      </Skeleton>
      <Block className="chart__content">
        <Skeleton
          className="chart__box"
          loading={loading}
          skeleton={<ChartSkeleton />}
        >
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
            <Line values={data} period={activePeriod} tab={activeTab} />
          </div>
        </Skeleton>
      </Block>
    </Block>
  );
};

export default Chart;
