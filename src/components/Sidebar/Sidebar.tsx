import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import SidebarDao from './elements/SidebarDao';
import SidebarNewProject from './elements/SidebarNewProject';
import SidebarOverview from './elements/SidebarOverview';
import SidebarSearch from './elements/SidebarSearch';
import SidebarTheme from './elements/SidebarTheme';
import clsx from 'clsx';
import { selectApp } from 'store/features/app/slice';
import { useTypedSelector } from 'hooks/useStore';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import './styles/Sidebar.scss';

interface SidebarProps {
  mini?: boolean;
  className?: string;
  onToggle?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ mini, className, onToggle }) => {
  const navigate = useNavigate();
  const { daoid } = useParams();
  const [searchValue, setSearchValue] = useState('');
  const { sidebarActive } = useTypedSelector(selectApp);
  const onChangeSearchValue = ({
    target: { value },
  }: React.ChangeEvent<HTMLInputElement>) => setSearchValue(value);

  return sidebarActive ? (
    <aside className={clsx('sidebar', className, { mini })}>
      <header className="sidebar__header">
        <img
          src={require('images/logo.png')}
          alt="logo"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate(`/${daoid}/dashboard/1`)}
        />
        <button className="sidebar__toggle" onClick={(e) => onToggle && onToggle(e)}>
          <ArrowLeftIcon />
        </button>
      </header>
      <div className="sidebar__search">
        <SidebarSearch
          active={!!mini}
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
