import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getDiscussionsState } from '@/store/widgetFeatures/selectors';
import { clearDiscussionsData } from '@/store/widgetFeatures/discussions/discussionsSlice';
import { fetchDiscussions } from '@/store/widgetFeatures/discussions/discussionsAsync';
import Block from '@components/Block/Block';
import DiscussionsItem from './DiscussionsItem';
import './Discussions.scss';

const Discussions = (props = {}) => {
  const dispatch = useDispatch();
  const { data } = useSelector(getDiscussionsState);

  useEffect(() => {
    dispatch(fetchDiscussions());
    return () => dispatch(clearDiscussionsData());
  }, []);

  return (
    <Block {...props} className="discussions">
      <Block.Header>
        <Block.Title>Discussions</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="discussions__list">
        {data.map((item) => (
          <DiscussionsItem {...item} key={item.room} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default Discussions;
