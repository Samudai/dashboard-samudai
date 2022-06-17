import React from 'react';
import cn from 'classnames';
import './SidebarSearch.scss';
import Magnifier from '@ui/SVG/Magnifier';

const SidebarSearch = ({ className, ...inputProps }) => {
  return (
    <div className={cn('sidebar-search', { [className]: !!className })}>
      <Magnifier className="sidebar-search__magnifier" />
      <input type="text" className="sidebar-search__input" {...inputProps} />
    </div>
  );
};

export default SidebarSearch;
