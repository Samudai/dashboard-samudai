import Block from '@components/Block/Block';
import React from 'react';
import cn from 'classnames';
import eventsData from '@/mockup/expected-events.json';
import ExpectedEventsItem from './ExpectedEventsItem';
import './ExpectedEvents.scss';

const ExpectedEvents = (props = {}) => {
  const {mini, className, ...restProps} = props;
  
  return (
    <Block {...restProps} className={cn('expected-events', className, { mini })}>
      <Block.Header className="expected-events__header">
        <Block.Title>Expected Events</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="expected-events__list">
        {eventsData.map((item) => (
          <ExpectedEventsItem {...item} key={item.idx} mini={mini} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
