import { useEffect, useState } from 'react';
import BlockTwitterSkeleton from './elements/BlockTwitterSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import {Block, SkeletonContainer} from 'components';
import BlockTwitterItem from './BlockTwitterItem';
import './BlockTwitter.scss';

const BlockTwitter: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise((res) => {});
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
        <SkeletonContainer
          className="block-twitter__list"
          component="ul"
          loading={loading}
          skeleton={<BlockTwitterSkeleton />}
        >
          {data.map(BlockTwitterItem)}
        </SkeletonContainer>
      </Block.Scrollable>
    </Block>
  );
};

export default BlockTwitter;
