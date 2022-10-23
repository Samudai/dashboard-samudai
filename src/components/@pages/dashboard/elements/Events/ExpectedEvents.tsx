import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { selectActiveDao, selectGuildId } from 'store/features/common/slice';
import { useLazyGetGuildEventsQuery } from 'store/services/Dashboard/dashboard';
import { DiscordEvent } from 'store/services/Dashboard/model';
import usePopup from 'hooks/usePopup';
import useRequest from 'hooks/useRequest';
import { useTypedSelector } from 'hooks/useStore';
import EventPopup from 'components/@popups/EventPopup/EventPopup';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';
import { gcalDataArrange, gcalGetEvents } from 'utils/calendar/googleCal';
import ExpectedEventsItem from './ExpectedEventsItem';
import ExpectedEventsSkeleton from './ExpectedEventsSkeleton';
import '../../styles/ExpectedEvents.scss';

const ExpectedEvents: React.FC = () => {
  const eventPopup = usePopup();
  const { daoid } = useParams();
  const [getDiscordEvents] = useLazyGetGuildEventsQuery();
  const activeDAO = useTypedSelector(selectActiveDao);
  const guildId = useTypedSelector(selectGuildId);
  const [data, setData] = useState<DiscordEvent[]>([]);
  const [gData, setGData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const response = await getDiscordEvents(guildId!).unwrap();
    setData(response?.data || []);
  });

  const [fetchGData, loading1] = useRequest(async function () {
    const data = await gcalGetEvents(
      daoid!,
      new Date(new Date().setDate(new Date().getDate() - 30)).toISOString(),
      new Date(new Date().setDate(new Date().getDate() + 30)).toISOString()
    );
    const output = gcalDataArrange(data);
    // console.log('calendar output', output);
    setGData(output);
  });

  const media = { '< 400': 'small' };

  useEffect(() => {
    fetchData();
    fetchGData();
  }, [daoid]);

  return (
    <Block media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Upcoming Events</Block.Title>
        <Block.Link onClick={eventPopup.open} />
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="expected-events__list"
          component="ul"
          loading={loading}
          skeleton={<ExpectedEventsSkeleton />}
        >
          {data?.slice(0, 3).map((item) => (
            <ExpectedEventsItem {...item} key={item.id} />
          ))}
        </Skeleton>
        <EventPopup
          active={eventPopup.active}
          onClose={eventPopup.close}
          dData={data}
          gData={gData}
        />
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
