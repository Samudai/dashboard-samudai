import React from 'react';
import clsx from 'clsx';
import { ChartTabType } from './types';

interface ChartTabProps {
  tab: ChartTabType;
  active: boolean;
  className?: string;
  onChangeTab: (t: ChartTabType) => void;
}

const ChartTab: React.FC<ChartTabProps> = ({
  tab,
  active,
  onChangeTab,
  className,
}) => {
  const Icon = tab.icon;
  return (
    <li className={clsx('chart-tab', className, { active })}>
      <button className="chart-tab__btn" onClick={() => onChangeTab(tab)}>
        <div className="chart-tab__ai">
          <Icon />
        </div>
        <div className="chart-tab__content">
          <h4 className="chart-tab__name">{tab.name}</h4>
          <p className="chart-tab__value">{tab.value}</p>
        </div>
      </button>
    </li>
  );
};

export default ChartTab;
