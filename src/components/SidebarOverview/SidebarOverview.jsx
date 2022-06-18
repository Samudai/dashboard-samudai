import React from 'react';
import cn from 'classnames';
import { useDispatch } from 'react-redux'; 
import { NavLink } from 'react-router-dom';
import SidebarSVG, { sidebarSvgIcons } from '@ui/SVG/groups/SidebarSVG';
import './SidebarOverview.scss';
import { toggleSidebar } from '@/store/features/app/appSlice';

const SidebarOverview = ({ mini }) => {
  const dispatch = useDispatch();
  const onClick = () => dispatch(toggleSidebar(false));

  return (
    <div className={cn("sidebar-overview", {mini})}>
      <h4 className="sidebar-overview__title">Overview</h4>
      <nav className="sidebar-overview__nav">
        <NavLink onClick={onClick} to="/" className="sidebar-overview__link">
          <SidebarSVG className="sidebar-overview__link-svg" icon={sidebarSvgIcons.dashboard} />
          <span className="sidebar-overview__link-text">Dashboard</span>
        </NavLink>
        <NavLink onClick={onClick} to="/project-board" className="sidebar-overview__link">
          <SidebarSVG className="sidebar-overview__link-svg" icon={sidebarSvgIcons.jobsBoard} />
          <span className="sidebar-overview__link-text">Project Board</span>
          <strong className="sidebar-overview__link-amount">2</strong>
        </NavLink>
        <NavLink onClick={onClick} to="/jobs-board" className="sidebar-overview__link">
          <SidebarSVG className="sidebar-overview__link-svg" icon={sidebarSvgIcons.projectBoard} />
          <span className="sidebar-overview__link-text">Jobs Boards</span>
        </NavLink>
        <NavLink onClick={onClick} to="/team" className="sidebar-overview__link">
          <SidebarSVG className="sidebar-overview__link-svg" icon={sidebarSvgIcons.team} />
          <span className="sidebar-overview__link-text">Team</span>
          <strong className="sidebar-overview__link-amount sidebar-overview__link-amount_small">55</strong>
        </NavLink>
      </nav>
    </div>
  );
};

export default SidebarOverview;
