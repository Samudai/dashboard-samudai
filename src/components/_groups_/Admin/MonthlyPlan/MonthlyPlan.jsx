import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import ProgressBar from '@components/ProgressBar/ProgressBar';
import colors from '@/constants/color.json';
import './MonthlyPlan.scss';

const MonthlyPlan = (props = {}) => {
  const {mini, className, ...restProps} = props;
  const targetData = {
    value: 70,
    duration: 2400,
    styles: {
      back: {
        lineWidth: 4,
        strokeStyle: 'rgba(253, 192, 135, .35)',
      },
      progress: {
        lineWidth: 6,
        strokeStyle: colors.orange,
      },
    },
  };

  const doneData = {
    value: 52,
    duration: 2500,
    label: '#progress% Progress', 
    styles: {
      back: {
        lineWidth: 4,
        strokeStyle: 'rgba(178, 255, 195, .35)',
      },
      progress: {
        lineWidth: 6,
        strokeStyle: colors.green,
      },
      text: {
        color: "#fff",
        x: 'center',
        y: 'center',
        align: "center",
        baseline: "middle",
        font: '400 14px Lato',
        maxWidth: 53
      }
    },
  };

  return (
    <Block {...restProps} className={cn("mountly-plan", className)}>
      <Block.Header>
        <Block.Title>Mountly Plan</Block.Title>
      </Block.Header>
      <Block.Scrollable className="mountly-plan__content">
        <div className="mountly-plan__info">
          <p className="mountly-plan__status">Project finished</p>
          <ul className="mountly-plan__values">
            <li className="mountly-plan__value orange">
              <span>Target</span> <strong>80</strong>
            </li>
            <li className="mountly-plan__value green">
              <span>Done</span> <strong>72</strong>
            </li>
          </ul>
        </div>
        <div className="mountly-plan__progress">
          <div className="mountly-plan__progress-box">
            <ProgressBar
              className="mountly-plan__chart"
              data={targetData}
              width={152}
              height={152} /* *** New line *** */
            />
            <ProgressBar
              className="mountly-plan__chart mountly-plan__chart_small"
              data={doneData}
              width={110}
              height={110}
            />
          </div>
        </div>
      </Block.Scrollable>
    </Block>
  );
};

export default MonthlyPlan;
