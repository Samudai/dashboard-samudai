import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { selectActiveDao } from 'store/features/common/slice';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import EventPopup from 'components/@popups/EventPopup/EventPopup';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import { gcalGetEvents } from 'utils/calendar/googleCal';
import ExpectedEventsItem from './ExpectedEventsItem';
import ExpectedEventsSkeleton from './ExpectedEventsSkeleton';
import '../../styles/ExpectedEvents.scss';

const ExpectedEvents: React.FC = () => {
  const eventPopup = usePopup();
  const { daoid } = useParams();
  const activeDAO = useTypedSelector(selectActiveDao);
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    gcalGetEvents(
      daoid!,
      new Date().toISOString(),
      new Date(new Date().setDate(new Date().getDate() + 5)).toISOString()
    ).then((res) => {
      !!res && res?.items && setData(res.items);
      // console.log(res.items);
    });
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
  }, [daoid]);

  return (
    <Block media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Expected Events</Block.Title>
        <Block.Link onClick={eventPopup.open} />
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="expected-events__list"
          component="ul"
          loading={loading}
          skeleton={<ExpectedEventsSkeleton />}
        >
          {data?.slice(0, 5).map((item) => (
            <ExpectedEventsItem {...item} key={item.id} />
          ))}
        </Skeleton>
        <EventPopup active={eventPopup.active} onClose={eventPopup.close} data={data} />
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
