import React from 'react';
import { useParams } from 'react-router-dom';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import { toggleExtendedSidebar } from 'store/features/app/slice';
import { useTypedDispatch } from 'hooks/useStore';
import RouteLink from 'ui/RouteLink';
import PaymentsIcon from 'ui/SVG/PaymentsIcon';
import SearchStatusIcon from 'ui/SVG/SearchStatusIcon';
import SidebarIcons from 'ui/SVG/sidebar';
import '../styles/SidebarOverview.scss';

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
          to={'/' + daoid + `/discovery`}
          icon={<SearchStatusIcon />}
          title="Discovery"
        />
        <RouteLink
          onClick={onClick}
          icon={<SidebarIcons.Dashboard />}
          to={`/${daoid}/dashboard/1`}
          title="Dashboard"
        />
        <RouteLink
          onClick={onClick}
          to={'/' + daoid + routes.payments}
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
