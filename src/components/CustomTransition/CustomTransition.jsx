import React from 'react';
import { CSSTransition } from 'react-transition-group';

const CustomTransition = ({children, ...props }) => {
  return (
    <CSSTransition
      {...props}
      mountOnEnter
      unmountOnExit
    >
      {children}
    </CSSTransition>
  );
}

export default CustomTransition;