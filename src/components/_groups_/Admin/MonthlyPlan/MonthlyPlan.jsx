import React from 'react';
import Block from '@components/Block/Block';
import './MonthlyPlan.scss';

const MonthlyPlan = (props) => {
  return (
    <Block className="mountly-plan">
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
            {/* <canvas className="mountly-plan__chart"></canvas> */}
            <span className="mountly-plan__chart">Progress bar in dev</span>
          </div>
        </div>
      </Block.Scrollable>
    </Block>
  );
};

export default MonthlyPlan;
