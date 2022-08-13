import { useEffect, useState } from 'react';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import Block from 'components/Block/Block';
import './UpcomingEvents.scss';
import ExpectedEventsItem from '../ExpectedEvents/ExpectedEventsItem';

const UpcomingEvents: React.FC = () => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<any[]>('/mockup/expected-events.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return null;
  
  return (
    <Block className="upcoming-events small">
      <Block.Header className="upcoming-events__header">
        <Block.Title>Upcoming Events</Block.Title>
      </Block.Header>
      <Block.Scrollable className="upcoming-events__content">
        
      </Block.Scrollable>
    </Block>
  );
};

export default UpcomingEvents;
