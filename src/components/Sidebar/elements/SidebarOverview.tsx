import React from 'react';
import { useParams } from 'react-router-dom';
import routes from 'root/router/routes';
import { replaceParam } from 'root/router/utils';
import { toggleExtendedSidebar } from 'store/features/app/slice';
import { selectActiveDao } from 'store/features/common/slice';
import usePopup from 'hooks/usePopup';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import DashboardAlert from 'components/UserProfile/DashboardAlert';
import RouteLink from 'ui/RouteLink';
import PaymentsIcon from 'ui/SVG/PaymentsIcon';
import SearchStatusIcon from 'ui/SVG/SearchStatusIcon';
import SidebarIcons from 'ui/SVG/sidebar';
import '../styles/SidebarOverview.scss';

const SidebarOverview = () => {
  const dispatch = useTypedDispatch();
  const activeDao = useTypedSelector(selectActiveDao);
  const { daoid } = useParams();
  const onClick = () => dispatch(toggleExtendedSidebar(false));
  const alertPopup = usePopup();

  return (
    <div className="sidebar-overview">
      <h4 className="sidebar-overview__title">Overview</h4>
      <nav className="sidebar-overview__nav">
        <div onClick={(e) => {}}>
          <RouteLink
            onClick={(e) => {
              e.stopPropagation();
              activeDao === '' && alertPopup.open();
              activeDao !== '' && onClick();
            }}
            icon={<SidebarIcons.Dashboard />}
            to={activeDao !== '' ? `/${activeDao}/dashboard/1` : '#'}
            title="Dashboard"
          />
        </div>
        <RouteLink
          onClick={onClick}
          to={'/' + activeDao + `/discovery`}
          icon={<SearchStatusIcon />}
          title="Discovery"
        />
        <RouteLink
          onClick={onClick}
          to={'/' + activeDao + routes.payments}
          icon={<PaymentsIcon />}
          title="Payments"
        />
        <RouteLink
          onClick={onClick}
          to={routes.messages + '/' + activeDao}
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
      <PopupBox active={alertPopup.active} onClose={alertPopup.close}>
        <DashboardAlert onClose={alertPopup.close} />
      </PopupBox>
    </div>
  );
};

export default SidebarOverview;
