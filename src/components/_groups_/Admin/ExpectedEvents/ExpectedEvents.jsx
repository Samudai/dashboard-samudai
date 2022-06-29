import Block from '@components/Block/Block';
import React from 'react';
import eventsData from '@/mockup/expected-events.json';
import ExpectedEventsItem from './ExpectedEventsItem';
import './ExpectedEvents.scss';

const ExpectedEvents = (props = {}) => {
  const media = {
    "< 400": "small"
  };
  return (
    <Block {...props} media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Expected Events</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="expected-events__list">
        {eventsData.map((item) => (
          <ExpectedEventsItem {...item} key={item.idx} mini={props.mini} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
