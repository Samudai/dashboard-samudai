import React from 'react';
import { Line } from 'react-chartjs-2';
import { getLineOptions, tooltipVerticalLine } from './settings';
import { chartDateFormatter, getGradient } from './utils';

const ChartLine = (props) => {
  const { values, showCount, gradient, color } = props;
  const data = {
    labels: values.slice(0, showCount).map(({ date }) => chartDateFormatter(date)),
    datasets: [
      {
        cubicInterpolationMode: 'monotone',
        data: values.slice(0, showCount).map(({ value }) => value),
        borderColor: color,
        borderWidth: 2,
        fill: true,
        backgroundColor: getGradient(gradient),
        pointRadius: 0,
        pointHoverRadius: 0,
        detail: {'i': 0}
      },
    ],
  };

  return (
    <Line 
      data={data} 
      options={getLineOptions(props)} 
      plugins={[tooltipVerticalLine]} 
    />
  );
};

export default ChartLine;
