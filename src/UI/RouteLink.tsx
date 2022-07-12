import React from 'react';
import clsx from 'clsx';
import { NavLink, NavLinkProps } from 'react-router-dom';

type RouteLinkProps = NavLinkProps & React.RefAttributes<HTMLAnchorElement> & {
  to: string;
  icon: (p: any) => JSX.Element
  title: string;
  children?: React.ReactNode;
  amount?: string | number;
  className?: string;
  amountSmall?: boolean;
};

const RouteLink: React.FC<RouteLinkProps> = ({
  to,
  icon,
  title,
  amount,
  children,
  className,
  amountSmall,
  ...props
}) => {
  const rootClasses = clsx('sidebar-overview__link', className);
  const amountClasses = clsx('sidebar-overview__link-amount', {
    'sidebar-overview__link-amount_small': amountSmall,
  });

  return (
    <NavLink {...props} to={to} className={rootClasses}>
      {icon && icon({ className: 'sidebar-overview__link-svg' })}
      <span className="sidebar-overview__link-text">{title}</span>
      {typeof amount === 'string' ||
        (typeof amount === 'number' && <strong className={amountClasses}>{amount}</strong>)}
      {children}
    </NavLink>
  );
};

export default RouteLink;
