import { useEffect, useState } from 'react';
import RecentActivitySkeleton from './elements/ReactActivitySkeleton';
import axios from 'axios';
import useRequest from 'hooks/useRequest';
import { Block, SkeletonContainer } from 'components';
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
        <SkeletonContainer
          className="activity__list"
          component="ul"
          loading={loading}
          skeleton={<RecentActivitySkeleton />}
        >
          {data.map(RecentActivityItem)}
        </SkeletonContainer>
      </Block.Scrollable>
    </Block>
  );
};

export default RecentActivity;
