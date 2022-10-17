import React from 'react';
import { useParams } from 'react-router-dom';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import { toggleExtendedSidebar } from 'store/features/app/slice';
import { useTypedDispatch } from 'hooks/useStore';
import RouteLink from 'ui/RouteLink';
import SidebarIcons from 'ui/SVG/sidebar';
import '../styles/SidebarOverview.scss';
import SearchStatusIcon from 'ui/SVG/SearchStatusIcon';
import PaymentsIcon from 'ui/SVG/PaymentsIcon';

const SidebarOverview = () => {
  const dispatch = useTypedDispatch();
  const { daoid } = useParams();
  const onClick = () => dispatch(toggleExtendedSidebar(false));

  return (
    <div className="sidebar-overview">
      <h4 className="sidebar-overview__title">Overview</h4>
      <nav className="sidebar-overview__nav">
        <RouteLink
          onClick={onClick}
          to={`/discovery/1`}
          icon={<SearchStatusIcon />}
          title="Discovery"
        />
        <RouteLink
          onClick={onClick}
          to={`/dashboard/1/${daoid}`}
          icon={<SidebarIcons.Dashboard />}
          title="Dashboard"
        />
        <RouteLink
          onClick={onClick}
          to={routes.payments + '/' + undefined}
          icon={<PaymentsIcon />}
          title="Payments"
        />
        <RouteLink
          onClick={onClick}
          to={routes.messages + '/' + daoid}
          icon={<SidebarIcons.Sms />}
          title="Messages"
        />
        <RouteLink
          onClick={onClick}
          to={routes.rewards}
          icon={<SidebarIcons.Rewards />}
          title="Rewards"
        />
      </nav>
    </div>
  );
};

export default SidebarOverview;
