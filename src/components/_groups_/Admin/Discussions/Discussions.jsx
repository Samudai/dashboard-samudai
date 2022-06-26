import React from 'react';
import cn from 'classnames';
import Block from '@components/Block/Block';
import discussionsData from '@/mockup/discussions.json';
import DiscussionsItem from './DiscussionsItem';
import './Discussions.scss';

const Discussions = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("discussions", className)}>
      <Block.Header>
        <Block.Title>Discussions</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="discussions__list">
        {discussionsData.map(DiscussionsItem)}
      </Block.Scrollable>
    </Block>
  );
}

export default Discussions;