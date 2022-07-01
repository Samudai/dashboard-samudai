import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import ExpectedEventsItem from './ExpectedEventsItem';
import { $get } from '@/http/$axios';
import './ExpectedEvents.scss';

const ExpectedEvents = (props = {}) => {
  const [data, setData] = useState([]);

  const media = {
    "< 400": "small"
  };
  
  const fetchData = async () => {
    const { data } = await $get('./mockup/expected-events.json');
    setData(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block {...props} media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Expected Events</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="expected-events__list">
        {data.map((item) => (
          <ExpectedEventsItem {...item} key={item.idx} mini={props.mini} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
