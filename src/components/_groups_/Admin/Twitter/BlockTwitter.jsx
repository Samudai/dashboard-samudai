import React from 'react';
import Block from '@components/Block/Block';
import twitterData from '@/mockup/block-twitter';
import BlockTwitterItem from './BlockTwitterItem';
import './BlockTwitter.scss';

const BlockTwitter = (props = {}) => {
  const media = {
    "< 400": "small"
  };
  return (
    <Block {...props} media={media} className="block-twitter">
      <Block.Header>
        <Block.Title>Twitter</Block.Title>
      </Block.Header>
      <Block.Scrollable className="block-twitter__list" component="ul">
        {twitterData.map(BlockTwitterItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default BlockTwitter;
