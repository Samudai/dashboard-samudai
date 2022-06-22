import React, { useState } from 'react';
import chartData from '@/mockup/chartdata';
import Block from '@components/Block/Block';
import ChartTab from './ChartTab';
import './Chart.scss';

const Chart = ({}) => {
  const [activeTab, setActiveTab] = useState(chartData.tabs[0].type);

  const onChangeTab = (tab) => {
    setActiveTab(tab);
  };

  return (
    <Block className="chart">
      <Block.Scrollable className="chart__tabs" component="ul">
        {chartData.tabs.map((tab) => (
          <ChartTab
            {...tab}
            key={tab.type}
            active={tab.type === activeTab}
            onChangeTab={onChangeTab} /* New Line */
          />
        ))}
      </Block.Scrollable>
      <Block className="chart__content"></Block>
    </Block>
  );
};

export default Chart;
