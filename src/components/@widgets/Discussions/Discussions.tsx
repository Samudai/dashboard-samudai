import { useEffect, useState } from 'react';
import DiscussionsSkeleton from './partials/DiscussionsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import DiscussionsItem from './DiscussionsItem';
import './Discussions.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const Discussions: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    
    const { data } = await axios.get<any[]>('/mockup/discussions.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="discussions">
      <Block.Header>
        <Block.Title>Discussions</Block.Title>
      </Block.Header>
      <Block.Scrollable className='discussions__content'>
        <Skeleton
          className="discussions__list"
          component="ul"
          loading={loading}
          skeleton={<DiscussionsSkeleton />}
        >
          {data.map((item) => (
            <DiscussionsItem {...item} key={item.room} />
          ))}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default Discussions;
