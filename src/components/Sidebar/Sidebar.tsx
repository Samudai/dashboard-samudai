import React, { useState } from 'react';
import clsx from 'clsx';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import SidebarSearch from './SidebarSearch/SidebarSearch';
import SidebarOverview from './SidebarOverview/SidebarOverview';
import SidebarNewProject from './SidebarNewProject/SidebarNewProject';
import SidebarTheme from './SidebarTheme/SidebarTheme';
import './Sidebar.scss';
import { useTypedSelector } from 'hooks/useStore';
import { selectApp } from 'store/features/app/slice';
import SidebarDao from './SidebarDao/SidebarDao';

interface SidebarProps {
  mini?: boolean;
  className?: string;
  onToggle?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mini, className, onToggle }) => {
  const [searchValue, setSearchValue] = useState('');
  const { sidebarActive } = useTypedSelector(selectApp);
  const onChangeSearchValue = ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(value);
  };

  return sidebarActive ? (
    <aside className={clsx('sidebar', className, { mini })}>
      <header className="sidebar__header">
        <img src={require('images/logo.png')} alt="logo" />
        <button className="sidebar__toggle" onClick={(e) => onToggle && onToggle(e)}>
          <ArrowLeftIcon />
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
      <div className="sidebar__dao">
        <SidebarDao />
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
  ) : null;
};

export default Sidebar;
