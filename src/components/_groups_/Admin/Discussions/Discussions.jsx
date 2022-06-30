import React, { useEffect } from 'react';
import data from './data.json';
import Block from '@components/Block/Block';
import DiscussionsItem from './DiscussionsItem';
import './Discussions.scss';

const Discussions = (props = {}) => {
  return (
    <Block {...props} className="discussions">
      <Block.Header>
        <Block.Title>Discussions</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="discussions__list">
        {data.map(DiscussionsItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default Discussions;
