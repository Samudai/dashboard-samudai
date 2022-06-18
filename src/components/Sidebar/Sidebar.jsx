import React, { useState } from 'react';
import cn from 'classnames';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import SidebarSearch from '@ui/SidebarSearch/SidebarSearch';
import SidebarOverview from '@components/SidebarOverview/SidebarOverview';
import SidebarNewProject from '@components/SidebarNewProject/SidebarNewProject';
import SidebarTheme from '@components/SidebarTheme/SidebarTheme';
import './Sidebar.scss';

const Sidebar = ({ mini, className, onToggle }) => {
  const [searchValue, setSearchValue] = useState('');
  const onChangeSearchValue = ({ target: { value } }) => setSearchValue(value);

  return (
    <aside className={cn('sidebar', { [className]: !!className, mini })}>
      <header className="sidebar__header">
        <img src={require('@images/logo.png')} alt="logo" />
        <button className="sidebar__toggle" onClick={onToggle}>
          <ArrowLeft />
        </button>
      </header>
      <div className="sidebar__search">
        <SidebarSearch
          placeholder="Keyword"
          name="search"
          value={searchValue}
          onChange={onChangeSearchValue}
          mini={mini}
        />
      </div>
      <div className="sidebar__overview">
        <SidebarOverview mini={mini} />
      </div>
      <div className="sidebar__newproject">
        <SidebarNewProject mini={mini} />
      </div>
      <div className="sidebar__theme">
        <SidebarTheme mini={mini} />
      </div>
    </aside>
  );
};

export default Sidebar;
