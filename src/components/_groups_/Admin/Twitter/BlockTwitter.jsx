import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTwitterState } from '@/store/widgetFeatures/selectors';
import { clearTwitterData } from '@/store/widgetFeatures/twitter/twitterSlice'; 
import { fetchTwitter } from '@/store/widgetFeatures/twitter/twitterAsync';
import Block from '@components/Block/Block';
import BlockTwitterItem from './BlockTwitterItem';
import './BlockTwitter.scss';

const BlockTwitter = (props = {}) => {
  const { data } = useSelector(getTwitterState);
  const dispatch = useDispatch();

  const media = {
    "< 400": "small"
  };

  useEffect(() => {
    dispatch(fetchTwitter());
    return () => dispatch(clearTwitterData());
  }, []);

  return (
    <Block {...props} media={media} className="block-twitter">
      <Block.Header>
        <Block.Title>Twitter</Block.Title>
      </Block.Header>
      <Block.Scrollable className="block-twitter__list" component="ul">
        {data.map(BlockTwitterItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default BlockTwitter;
