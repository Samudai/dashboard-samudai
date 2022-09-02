import React from 'react';
import { useTypedDispatch } from 'hooks/useStore';
import { toggleExtendedSidebar } from 'store/features/app/slice';
import SidebarIcons from 'ui/SVG/sidebar';
import routes from 'root/router/routes';
import RouteLink from 'ui/RouteLink';
import '../styles/SidebarOverview.scss';
import { replaceParam } from 'root/router/utils';

const SidebarOverview = () => {
  const dispatch = useTypedDispatch();
  
  const onClick = () => dispatch(toggleExtendedSidebar(false));

  return (
    <div className="sidebar-overview">
      <h4 className="sidebar-overview__title">Overview</h4>
      <nav className="sidebar-overview__nav">
        <RouteLink
          onClick={onClick}
          to={replaceParam(routes.dashboard, 'id', '1')}
          icon={SidebarIcons.Dashboard}
          title="Dashboard"
        />
        <RouteLink
          onClick={onClick}
          to={routes.projectsTotal}
          icon={SidebarIcons.ProjectBoard}
          amount={2}
          title="Project Board"
        />
        <RouteLink
          onClick={onClick}
          to={routes.jobs}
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
        <RouteLink
          onClick={onClick}
          to={routes.messages}
          icon={SidebarIcons.Sms}
          title="Messages"
        />
      </nav>
    </div>
  );
};

export default SidebarOverview;
