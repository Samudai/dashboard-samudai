import React from 'react';
import { useParams } from 'react-router-dom';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import { toggleExtendedSidebar } from 'store/features/app/slice';
import { useTypedDispatch } from 'hooks/useStore';
import RouteLink from 'ui/RouteLink';
import SidebarIcons from 'ui/SVG/sidebar';
import '../styles/SidebarOverview.scss';

const SidebarOverview = () => {
  const dispatch = useTypedDispatch();
  const { daoid } = useParams();
  console.log(`${routes.dashboard}/1/${daoid}`);
  console.log();
  const onClick = () => dispatch(toggleExtendedSidebar(false));

  return (
    <div className="sidebar-overview">
      <h4 className="sidebar-overview__title">Overview</h4>
      <nav className="sidebar-overview__nav">
        <RouteLink
          onClick={onClick}
          to={`/dashboard/1/${daoid}`}
          icon={SidebarIcons.Dashboard}
          title="Dashboard"
        />
        <RouteLink
          onClick={onClick}
          to={routes.projectsTotal + '/' + daoid}
          icon={SidebarIcons.ProjectBoard}
          // amount={}
          title="Project Board"
        />
        <RouteLink
          onClick={onClick}
          to={routes.jobs + '/' + daoid}
          icon={SidebarIcons.JobsBoard}
          title="Jobs Boards"
        />
        <RouteLink
          onClick={onClick}
          to={routes.team + '/' + daoid}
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
          to={routes.messages + '/' + daoid}
          icon={SidebarIcons.Sms}
          title="Messages"
        />
      </nav>
    </div>
  );
};

export default SidebarOverview;
