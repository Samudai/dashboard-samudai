import clsx from 'clsx';
import { CSSTransition } from 'react-transition-group';
import './Popup.scss';

interface PopupProps {
  active: boolean;
  children: React.ReactNode;
  className?: string;
}

const Popup: React.FC<PopupProps> = ({
  active,
  children,
  className
}) => {
  return (
    <CSSTransition
      classNames="popup"
      timeout={350}
      in={active}
      mountOnEnter
      unmountOnExit
    >
      <div className={clsx("popup custom-scrollbar", className)}>
        <div className="popup__scrollable">
          {children}
        </div>
      </div>
    </CSSTransition>
  );
}

export default Popup;