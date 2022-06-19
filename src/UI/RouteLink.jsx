import React from 'react';
import cn from 'classnames';
import SidebarSVG from '@ui/SVG/groups/SidebarSVG';
import { NavLink } from 'react-router-dom';

const RouteLink = ({ to, icon, title, amount, children, className, amountSmall, ...props }) => {
  const rootClasses = cn('sidebar-overview__link', { [className]: !!className });
  const amountClasses = cn('sidebar-overview__link-amount', { 'sidebar-overview__link-amount_small': amountSmall });

  return (
    <NavLink {...props} to={to} className={rootClasses}>
      <SidebarSVG className="sidebar-overview__link-svg" icon={icon} />
      <span className="sidebar-overview__link-text">{title}</span>
      {typeof amount === 'string' || typeof amount === 'number' && <strong className={amountClasses}>{amount}</strong>}
      {children}
    </NavLink>
  );
};

export default RouteLink;
