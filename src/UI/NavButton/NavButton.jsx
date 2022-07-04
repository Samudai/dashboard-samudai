import React from 'react';
import cn from 'classnames';
import ArrowLeft from '@ui/SVG/ArrowLeft';
import './NavButton.scss';

const NavButton = ({ type = "prev", className, ...props }) => {
  return (
    <button {...props} className={cn('nav-button', type, className)}>
      <ArrowLeft />
    </button>
  );
}

export default NavButton;