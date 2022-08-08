import { useEffect, useState } from 'react';
import ExpectedEventsSkeleton from './partials/ExpectedEventsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import ExpectedEventsItem from './ExpectedEventsItem';
import './ExpectedEvents.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const ExpectedEvents: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<any[]>('/mockup/expected-events.json');
    setData(data);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Expected Events</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="expected-events__list"
          component="ul"
          loading={loading}
          skeleton={<ExpectedEventsSkeleton />}
        >
          {data.map((item) => (
            <ExpectedEventsItem {...item} key={item.idx} />
          ))}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
