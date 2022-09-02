import { useEffect, useState } from 'react';
import axios from 'axios';
import { IEvent } from 'root/@types/Event';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import EventList from 'components/EventList/EventList';
import '../styles/UpcomingEvents.scss';

const UpcomingEvents: React.FC = () => {
  const [data, setData] = useState<IEvent[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<IEvent[]>('/mockup/user/events.json');
    setData(data);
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
        <EventList className="upcoming-events__list" events={data} />
      </Block.Scrollable>
    </Block>
  );
};

export default UpcomingEvents;
