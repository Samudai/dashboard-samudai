import { useEffect, useState } from 'react';
import BlockTwitterSkeleton from './TwitterSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import BlockTwitterItem from './TwitterItem';
import '../../styles/Twitter.scss';

const Twitter: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<any[]>('/mockup/twitter.json');
    setData(data);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block media={media} className="block-twitter">
      <Block.Header>
        <Block.Title>Twitter</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="block-twitter__list"
          component="ul"
          loading={loading}
          skeleton={<BlockTwitterSkeleton />}
        >
          {data.map(BlockTwitterItem)}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Twitter;
