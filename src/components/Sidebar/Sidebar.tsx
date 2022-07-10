import React, { useState } from 'react';
import cn from 'classnames';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import SidebarSearch from './SidebarSearch/SidebarSearch';
import SidebarOverview from './SidebarOverview/SidebarOverview';
import SidebarNewProject from './SidebarNewProject/SidebarNewProject';
import SidebarTheme from './SidebarTheme/SidebarTheme';
import './Sidebar.scss';

interface SidebarProps {
  mini?: boolean;
  className?: string;
  onToggle?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mini, className, onToggle }) => {
  const [searchValue, setSearchValue] = useState('');
  const onChangeSearchValue = ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(value);
  };

  return (
    <aside className={cn('sidebar', className, { mini })}>
      <header className="sidebar__header">
        <img src={require('@images/logo.png')} alt="logo" />
        <button className="sidebar__toggle" onClick={(e) => onToggle && onToggle(e)}>
          <ArrowLeft />
        </button>
      </header>
      <div className="sidebar__search">
        <SidebarSearch
          placeholder="Keyword"
          name="search"
          value={searchValue}
          onChange={onChangeSearchValue}
        />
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
