import React from 'react';
import cn from 'classnames';
import { useDispatch } from 'react-redux';
import { toggleSidebar } from '@/store/features/app/appSlice';
import SidebarIcons from '@ui/SVG/sidebar';
import routes from '@/router/routes';
import RouteLink from '@ui/RouteLink';
import './SidebarOverview.scss';

const SidebarOverview = ({ mini }) => {
  const dispatch = useDispatch();
  const onClick = () => dispatch(toggleSidebar(false));

  return (
    <div className={cn('sidebar-overview', { mini })}>
      <h4 className="sidebar-overview__title">Overview</h4>
      <nav className="sidebar-overview__nav">
        <RouteLink
          onClick={onClick}
          to={routes.dashboard}
          icon={SidebarIcons.Dashboard}
          title="Dashboard"
        />
        <RouteLink
          onClick={onClick}
          to={routes.projectSummary}
          icon={SidebarIcons.ProjectBoard}
          amount={2}
          title="Project Board"
        />
        <RouteLink
          onClick={onClick}
          to={routes.jobsBoard}
          icon={SidebarIcons.JobsBoard}
          title="Jobs Boards"
        />
        <RouteLink
          onClick={onClick}
          to={routes.team}
          icon={SidebarIcons.Team}
          amount={55}
          title="Team"
          amountSmall
        />
        <RouteLink 
          onClick={onClick}
          to={routes.rewards}
          icon={SidebarIcons.Rewards}
          title="Rewards"
        />
      </nav>
    </div>
  );
};

export default SidebarOverview;
