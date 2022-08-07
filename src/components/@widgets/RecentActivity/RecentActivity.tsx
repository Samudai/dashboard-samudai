import { useEffect, useState } from 'react';
import RecentActivitySkeleton from './partials/ReactActivitySkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import RecentActivityItem from './RecentActivityItem';
import './RecentActivity.scss';
import Block from 'components/Block/Block';
import Skeleton from 'components/Skeleton/Skeleton';

const RecentActivity: React.FC = (props = {}) => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    const { data } = await axios.get<any[]>('/mockup/activity.json');
    setData(data);
  });

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Block className="activity">
      <Block.Header>
        <Block.Title>Recent Activity</Block.Title>
      </Block.Header>
      <Block.Scrollable>
        <Skeleton
          className="activity__list"
          component="ul"
          loading={loading}
          skeleton={<RecentActivitySkeleton />}
        >
          {data.map(RecentActivityItem)}
        </Skeleton>
      </Block.Scrollable>
    </Block>
  );
};

export default RecentActivity;
