import { useEffect, useState } from 'react';
import ExpectedEventsSkeleton from './partials/ExpectedEventsSkeleton';
import axios from 'axios';
import { toggleEvents } from 'store/features/popup/slice';
import useRequest from 'hooks/useRequest';
import { useTypedDispatch } from 'hooks/useStore';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import ExpectedEventsItem from './ExpectedEventsItem';
import './ExpectedEvents.scss';

const ExpectedEvents: React.FC = () => {
  const dispatch = useTypedDispatch();
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<any[]>('/mockup/expected-events.json');
    setData(data);
  });

  const media = { '< 400': 'small' };

  const handleOpenEvents = () => {
    dispatch(toggleEvents(true));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Expected Events</Block.Title>
        <Block.Link onClick={handleOpenEvents} />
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
