import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getEventsState } from '@/store/widgetFeatures/selectors';
import { fetchEvents } from '@/store/widgetFeatures/expectedEvents/expectedEventsAsync';
import { clearEventsData } from '@/store/widgetFeatures/expectedEvents/expectedEventsSlice';
import Block from '@components/Block/Block';
import ExpectedEventsItem from './ExpectedEventsItem';
import './ExpectedEvents.scss';

const ExpectedEvents = (props = {}) => {
  const { data } = useSelector(getEventsState);
  const dispatch = useDispatch();

  const media = {
    "< 400": "small"
  };
  
  useEffect(() => {
    dispatch(fetchEvents());
    return () => dispatch(clearEventsData());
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
