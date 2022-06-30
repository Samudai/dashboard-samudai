import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getActivityState } from '@/store/widgetFeatures/selectors';
import { fetchActivity } from '@/store/widgetFeatures/activity/activityAsync';
import { clearActivityData } from '@/store/widgetFeatures/activity/activitySlice';
import Block from '@components/Block/Block';
import RecentActivityItem from './RecentActivityItem';
import './RecentActivity.scss';

const RecentActivity = (props = {}) => {
  const { data } = useSelector(getActivityState);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchActivity());
    return () => dispatch(clearActivityData());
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
