import React from 'react';
import ChartSVG, { chartSvgIcons } from '@ui/SVG/groups/ChartSVG';

const ChartTooltip = (props) => {
  return (
    <div className="chart-tooltip">
      <ChartSVG icon={chartSvgIcons.increase} />
      <span>+15%</span>
    </div>
  );
};

export default ChartTooltip;
