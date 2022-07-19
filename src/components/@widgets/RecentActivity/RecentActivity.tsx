import { useEffect, useState } from 'react';
import axios from 'axios';
import Block from 'components/Block/Block';
import RecentActivityItem from './RecentActivityItem';
import './RecentActivity.scss';

const RecentActivity: React.FC = (props = {}) => {
  const [data, setData] = useState<any[]>([]);

  const fetchActivity = async () => {
    const { data } = await axios.get<any[]>('/mockup/activity.json');
    setData(data);
  };

  useEffect(() => {
    fetchActivity();
  }, []);

  return (
    <Block className="activity">
      <Block.Header>
        <Block.Title>Recent Activity</Block.Title>
      </Block.Header>
      <Block.Scrollable className="activity__list" component="ul">
        {data.map(RecentActivityItem)}
      </Block.Scrollable>
    </Block>
  );
};

export default RecentActivity;
