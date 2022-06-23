import React from 'react';
import cn from 'classnames';
import { useDispatch } from 'react-redux';
import { sidebarSvgIcons } from '@ui/SVG/groups/SidebarSVG';
import { toggleSidebar } from '@/store/features/app/appSlice';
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
          to={routes.projectBoard}
          icon={sidebarSvgIcons.dashboard}
          title="Dashboard" /* Prettier Next Line */
        />
        <RouteLink
          onClick={onClick}
          to={routes.admin}
          icon={sidebarSvgIcons.projectBoard}
          amount={2}
          title="Project Board"
        />
        <RouteLink
          onClick={onClick}
          to={routes.jobsBoard}
          icon={sidebarSvgIcons.jobsBoard}
          title="Jobs Boards" /* Prettier Next Line */
        />
        <RouteLink
          onClick={onClick}
          to={routes.team}
          icon={sidebarSvgIcons.team}
          amount={55}
          title="Team"
          amountSmall
        />
      </nav>
    </div>
  );
};

export default SidebarOverview;
