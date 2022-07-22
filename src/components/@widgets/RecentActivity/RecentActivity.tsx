import { useEffect, useState } from 'react';
import RecentActivitySkeleton from './elements/ReactActivitySkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import { Block, Skeleton } from 'components';
import RecentActivityItem from './RecentActivityItem';
import './RecentActivity.scss';

const RecentActivity: React.FC = (props = {}) => {
  const [data, setData] = useState<any[]>([]);
  const [fetchData, loading] = useRequest(async function () {
    await new Promise((res) => {});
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
