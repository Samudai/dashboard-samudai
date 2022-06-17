import React, { useState } from 'react';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import SidebarSearch from '@ui/SidebarSearch/SidebarSearch';
import './Sidebar.scss';
import SidebarOverview from '@components/SidebarOverview/SidebarOverview';
import SidebarNewProject from '@components/SidebarNewProject/SidebarNewProject';
import SidebarTheme from '@components/SidebarTheme/SidebarTheme';

const Sidebar = ({ mini }) => {
  const [searchValue, setSearchValue] = useState('');

  const onChangeSearchValue = ({ target: { value } }) => setSearchValue(value);

  return (
    <aside className="sidebar">
      <header className="sidebar__header">
        <img src={require('@images/logo.png')} alt="logo" />
        <button className="sidebar__toggle">
          <ArrowLeft />
        </button>
      </header>
      <div className="sidebar__search">
        <SidebarSearch placeholder="Keyword" value={searchValue} onChange={onChangeSearchValue} />
      </div>
      <div className="sidebar__overview">
        <SidebarOverview />
      </div>
      <div className="sidebar__newproject">
        <SidebarNewProject />
      </div>
      <div className="sidebar__theme">
        <SidebarTheme />
      </div>
    </aside>
  );
};

export default Sidebar;
