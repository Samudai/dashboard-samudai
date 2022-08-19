import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { CSSTransition } from 'react-transition-group';
import Popup from '../Popup/Popup';
import clsx from 'clsx';
import { getStatusPopup } from 'store/features/popup/handlers';
import { selectPopups } from 'store/features/popup/slice';
import { useTypedSelector } from 'hooks/useStore';
import { toggleScroll } from 'utils/use';
import './PopupBox.scss';

interface PopupBoxProps {
  className?: string;
  popupClassName?: string;
  active: boolean;
  children: React.ReactNode;
  onClose?: () => void;
}

const PopupBox: React.FC<PopupBoxProps> = ({
  active,
  children,
  className,
  popupClassName,
  onClose,
}) => {
  const popups = useTypedSelector(selectPopups);

  const handleClickWrapper = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  useEffect(() => {
    toggleScroll(!getStatusPopup(popups));
  }, [popups]);

  const Children = (
    <CSSTransition
      classNames="popup-box"
      timeout={350}
      in={active}
      mountOnEnter
      unmountOnExit
    >
      <div className={clsx('popup-box custom-scrollbar', className)}>
        <div
          className={clsx('popup-box__scrollable', popupClassName || 'popup-box__fade')}
          onMouseDown={handleClickWrapper}
        >
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              if (child.type !== Popup) return child;
              return React.cloneElement(child, { onClose });
            }
            return null;
          })}
        </div>
      </div>
    </CSSTransition>
  );
  const container = document.getElementById('app');

  return container ? ReactDOM.createPortal(Children, container) : null;
};

export default PopupBox;
