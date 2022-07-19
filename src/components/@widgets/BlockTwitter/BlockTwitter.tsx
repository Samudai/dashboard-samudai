import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from 'components/Block/Block';
import BlockTwitterItem from './BlockTwitterItem';
import './BlockTwitter.scss';

const BlockTwitter: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  const media = { '< 400': 'small' };

  const fetchTwitter = async () => {
    const { data } = await axios.get<any[]>('/mockup/twitter.json');
    setData(data);
  };

  useEffect(() => {
    fetchTwitter();
  }, []);

  return (
    <Block media={media} className="block-twitter">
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
