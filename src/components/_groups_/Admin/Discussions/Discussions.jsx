import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import DiscussionsItem from './DiscussionsItem';
import { $get } from '@/http/$axios';
import './Discussions.scss';

const Discussions = (props = {}) => {
  const [data, setData] = useState([]);

  const fetchDiscussions = async () => {
    const { data } = await $get('./mockup/discussions.json');
    setData(data);
  };

  useEffect(() => {
    fetchDiscussions();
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
