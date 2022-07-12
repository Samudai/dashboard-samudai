import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from '@components/Block/Block';
import DiscussionsItem from './DiscussionsItem';
import './Discussions.scss';

const Discussions: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  const fetchDiscussions = async () => {
    const { data } = await axios.get<any[]>('/mockup/discussions.json');
    setData(data);
  };

  useEffect(() => {
    fetchDiscussions();
  }, []);

  return (
    <Block className="discussions">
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
