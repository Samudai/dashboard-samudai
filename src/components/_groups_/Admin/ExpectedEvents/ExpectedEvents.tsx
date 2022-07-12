import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from '@components/Block/Block';
import ExpectedEventsItem from './ExpectedEventsItem';
import './ExpectedEvents.scss';

const ExpectedEvents: React.FC = () => {
  const [data, setData] = useState<any[]>([]);

  const media = { "< 400": "small" };
  
  const fetchData = async () => {
    const { data } = await axios.get<any[]>('/mockup/expected-events.json');
    setData(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block media={media} className="expected-events">
      <Block.Header className="expected-events__header">
        <Block.Title>Expected Events</Block.Title>
      </Block.Header>
      <Block.Scrollable component="ul" className="expected-events__list">
        {data.map((item) => (
          <ExpectedEventsItem {...item} key={item.idx} />
        ))}
      </Block.Scrollable>
    </Block>
  );
};

export default ExpectedEvents;
