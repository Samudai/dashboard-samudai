import React from 'react';
import cn from 'classnames';
import ChartSVG from '@ui/SVG/groups/ChartSVG';

const ChartTab = (tab) => {
  const { name, icon, color, value, active, onChangeTab, className } = tab;
  return (
    <li className={cn('chart-tab', className, { active })}>
      <button className="chart-tab__btn" onClick={() => onChangeTab(tab)}>
        <div className="chart-tab__ai">
          <ChartSVG icon={icon} strokeColor={color} />
        </div>
        <div className="chart-tab__content">
          <h4 className="chart-tab__name">{name}</h4>
          <p className="chart-tab__value">{value}</p>
        </div>
      </button>
    </li>
  );
};

export default ChartTab;
