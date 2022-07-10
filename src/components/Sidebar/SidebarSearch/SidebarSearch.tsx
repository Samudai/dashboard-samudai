import React from 'react';
import cn from 'classnames';
import Magnifier from '@ui/SVG/Magnifier';
import './SidebarSearch.scss';

type SidebarSearchProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

const SidebarSearch: React.FC<SidebarSearchProps> = ({ className, ...inputProps }) => {
  return (
    <div className={cn('sidebar-search', className)}>
      <Magnifier className="sidebar-search__magnifier" />
      <input type="text" className="sidebar-search__input" {...inputProps} />
    </div>
  );
};

export default SidebarSearch;
