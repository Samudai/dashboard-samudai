import React from 'react';
import cn from 'classnames';
import './RouteHeader.scss';

const RouteHeader = ({ className, title, children, ...props }) => {
  return (
    <header className={cn("route-header", className)}>
      {title && <h1 className="route-header__title">{title}</h1>}
      {children}
    </header>
  );
}

export default RouteHeader;