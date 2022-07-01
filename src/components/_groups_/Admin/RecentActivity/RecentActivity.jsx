import React, { useEffect, useState } from 'react';
import Block from '@components/Block/Block';
import RecentActivityItem from './RecentActivityItem';
import { $get } from '@/http/$axios';
import './RecentActivity.scss';

const RecentActivity = (props = {}) => {
  const [data, setData] = useState([]);

  const fetchActivity = async () => {
    const { data } = await $get('./mockup/activity.json');
    setData(data);
  };

  useEffect(() => {
    fetchActivity();
  }, []);

  return (
    <Block {...props} className="activity">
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
