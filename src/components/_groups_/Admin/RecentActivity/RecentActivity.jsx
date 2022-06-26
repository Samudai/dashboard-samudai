import Block from '@components/Block/Block';
import cn from 'classnames';
import React from 'react';
import activityData from '@/mockup/activity';
import RecentActivityItem from './RecentActivityItem';
import './RecentActivity.scss';

const RecentActivity = (props = {}) => {
  const {mini, className, ...restProps} = props;
  return (
    <Block {...restProps} className={cn("activity", className)}>
      <Block.Header>
        <Block.Title>Recent Activity</Block.Title>
      </Block.Header>
      <Block.Scrollable className="activity__list" component="ul">
        {activityData.map(RecentActivityItem)}
      </Block.Scrollable>
    </Block>
  );
}

export default RecentActivity;