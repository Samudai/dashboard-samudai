import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import twitterData from '@/mockup/block-twitter';
import BlockTwitterItem from './BlockTwitterItem';
import './BlockTwitter.scss';

const BlockTwitter = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("block-twitter", {mini}, className)}>
      <Block.Header>
        <Block.Title>Twitter</Block.Title>
      </Block.Header>
      <Block.Scrollable className="block-twitter__list" component="ul">
        {twitterData.map(BlockTwitterItem)}
      </Block.Scrollable>
    </Block>
  );
}

export default BlockTwitter;