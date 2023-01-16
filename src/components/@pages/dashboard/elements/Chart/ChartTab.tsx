import React from 'react';
import { ChartData } from 'chart.js';
import clsx from 'clsx';
import { ChartTabType } from './types';

interface ChartTabProps {
  tab: ChartTabType;
  active: boolean;
  className?: string;
  onChangeTab: (t: ChartTabType) => void;
  values: any;
}

const ChartTab: React.FC<ChartTabProps> = ({
  tab,
  active,
  onChangeTab,
  className,
  values: values1,
}) => {
  const Icon = tab.icon;
  // console.log('chart', values1);
  return (
    <li className={clsx('chart-tab', className, { active })}>
      <button className="chart-tab__btn" onClick={() => onChangeTab(tab)}>
        <div className="chart-tab__ai">
          <Icon />
        </div>
        <div className="chart-tab__content">
          <h4 className="chart-tab__name">
            {tab.name === '24 Hour Page Visits' ? tab.name : 'Coming Soon'}
          </h4>
          <p className="chart-tab__value">
            {tab?.name !== '24 Hour Page Visits'
              ? '....'
              : !isNaN(values1?.[0]?.value)
              ? values1?.[0]?.value
              : '....'}
          </p>
        </div>
      </button>
    </li>
  );
};

export default ChartTab;
