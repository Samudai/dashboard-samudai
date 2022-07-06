import React from 'react';
import cn from 'classnames';
import Magnifier from '@ui/SVG/Magnifier';
import './SidebarSearch.scss';

const SidebarSearch = ({ className, mini, ...inputProps }) => {
  return (
    <div className={cn('sidebar-search', { [className]: !!className, mini })}>
      <Magnifier className="sidebar-search__magnifier" />
      <input type="text" className="sidebar-search__input" {...inputProps} />
    </div>
  );
};

export default SidebarSearch;
