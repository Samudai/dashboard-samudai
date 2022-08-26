import { useEffect, useState } from 'react';
import ExpectedEventsSkeleton from './partials/ExpectedEventsSkeleton';
import axios from 'axios';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import EventPopup from 'components/@popups/EventPopup/EventPopup';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import ExpectedEventsItem from './ExpectedEventsItem';
import './ExpectedEvents.scss';

const ExpectedEvents: React.FC = () => {
  const { activePopup, handlePopupToggle } = usePopup();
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
        <Block.Link onClick={handlePopupToggle} />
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
        <EventPopup active={activePopup} onClose={handlePopupToggle} />
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
