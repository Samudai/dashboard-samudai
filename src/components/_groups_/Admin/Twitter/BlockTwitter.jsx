import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import BlockTwitterItem from './BlockTwitterItem';
import { $get } from '@/http/$axios';
import './BlockTwitter.scss';

const BlockTwitter = (props = {}) => {
  const [data, setData] = useState([]);

  const media = {
    "< 400": "small"
  };

  const fetchTwitter = async () => {
    const {data} = await $get('./mockup/twitter.json');
    setData(data);
  };

  useEffect(() => {
    fetchTwitter();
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
