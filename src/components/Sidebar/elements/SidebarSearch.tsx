import React from 'react';
import clsx from 'clsx';
import Magnifier from 'ui/SVG/Magnifier';
import '../styles/SidebarSearch.scss';

type SidebarSearchProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

const SidebarSearch: React.FC<SidebarSearchProps> = ({ className, ...inputProps }) => {
  return (
    <div className={clsx('sidebar-search', className)}>
      <Magnifier className="sidebar-search__magnifier" />
      <input type="text" className="sidebar-search__input" {...inputProps} />
    </div>
  );
};

export default SidebarSearch;
