import React from 'react';
import ChartSVG, { chartSvgIcons } from '@ui/SVG/groups/ChartSVG';

const ChartTooltip = ({ active, payload, data }) => {
  return active ? (
    <div className="chart-tooltip">
      <ChartSVG icon={chartSvgIcons.increase} />
      <span>{payload[0].value}%</span>
    </div>
  ) : null;
};

export default ChartTooltip;
