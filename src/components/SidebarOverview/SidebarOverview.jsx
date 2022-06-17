import React from 'react';
import SidebarSVG, { sidebarSvgIcons } from '@ui/SVG/groups/SidebarSVG';
import './SidebarOverview.scss';

const SidebarOverview = (props) => {
  return (
    <div className="sidebar-overview">
      <h4 className="sidebar-overview__title">Overview</h4>
      <nav className="sidebar-overview__nav">
        <button className="sidebar-overview__link active">
          <SidebarSVG className="sidebar-overview__link-svg" icon={sidebarSvgIcons.dashboard} />
          <span className="sidebar-overview__link-text">Dashboard</span>
        </button>
        <button className="sidebar-overview__link">
          <SidebarSVG className="sidebar-overview__link-svg" icon={sidebarSvgIcons.jobsBoard} />
          <span className="sidebar-overview__link-text">Project Board</span>
          <strong className="sidebar-overview__link-amount">2</strong>
        </button>
        <button className="sidebar-overview__link">
          <SidebarSVG className="sidebar-overview__link-svg" icon={sidebarSvgIcons.projectBoard} />
          <span className="sidebar-overview__link-text">Jobs Boards</span>
        </button>
        <button className="sidebar-overview__link">
          <SidebarSVG className="sidebar-overview__link-svg" icon={sidebarSvgIcons.team} />
          <span className="sidebar-overview__link-text">Team</span>
          <strong className="sidebar-overview__link-amount sidebar-overview__link-amount_small">55</strong>
        </button>
      </nav>
    </div>
  );
};

export default SidebarOverview;
