import { CSSTransition } from 'react-transition-group';
import { CSSTransitionProps } from 'react-transition-group/CSSTransition';

type CustomTransitionProps = CSSTransitionProps & {
  children: React.ReactNode;
};

const CustomTransition: React.FC<CustomTransitionProps> = ({ children, ...props }) => {
  return (
    <CSSTransition {...props} mountOnEnter unmountOnExit>
      {children}
    </CSSTransition>
  );
};

export default CustomTransition;
