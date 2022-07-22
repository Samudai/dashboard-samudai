import { useEffect, useState } from 'react';
import ExpectedEventsSkeleton from './elements/ExpectedEventsSkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import { Block, SkeletonContainer } from 'components';
import ExpectedEventsItem from './ExpectedEventsItem';
import './ExpectedEvents.scss';

const ExpectedEvents: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise((res) => {});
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
        <SkeletonContainer
          className="expected-events__list"
          component="ul"
          loading={loading}
          skeleton={<ExpectedEventsSkeleton />}
        >
          {data.map((item) => (
            <ExpectedEventsItem {...item} key={item.idx} />
          ))}
        </SkeletonContainer>
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
