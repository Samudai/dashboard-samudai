import { useEffect, useState } from 'react';
import axios from 'axios';
import { useLazyGetMemberEventsQuery } from 'store/services/Dashboard/dashboard';
import { DiscordEvent } from 'store/services/Dashboard/model';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import { EventList } from 'components/events';
import { IEvent } from 'utils/types/Event';
import { getMemberId } from 'utils/utils';
import '../styles/UpcomingEvents.scss';

const UpcomingEvents: React.FC = () => {
  const [data, setData] = useState<DiscordEvent[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [getDiscordEvents] = useLazyGetMemberEventsQuery();

  const [fetchData] = useRequest(async function () {
    setLoading(true);
    const response = await getDiscordEvents(
      '8daf9c85-fc79-438d-b970-b58bced5624e' || getMemberId()
    ).unwrap();
    setData(response?.data || []);
    console.log('response::', response);
    setLoading(false);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="upcoming-events small">
      <Block.Header className="upcoming-events__header">
        <Block.Title>Upcoming Events</Block.Title>
      </Block.Header>
      <Block.Scrollable className="upcoming-events__content">
        {!loading && data.length > 0 && (
          <EventList className="upcoming-events__list" events={data} />
        )}
        {!loading && data.length === 0 && (
          <div style={{ color: 'white' }}>No upcoming events</div>
        )}
      </Block.Scrollable>
    </Block>
  );
};

export default UpcomingEvents;
