import React, { ReactElement, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { CSSTransition } from 'react-transition-group';
import Popup from '../Popup/Popup';
import clsx from 'clsx';
import { decrementPopup, incrementPopup } from 'store/features/popup/slice';
import { useTypedDispatch } from 'hooks/useStore';
import './PopupBox.scss';

interface PopupBoxProps {
  className?: string;
  popupClassName?: string;
  active: boolean;
  children: React.ReactNode;
  containerId?: string;
  effect?: 'side' | 'filter' | 'default';
  onClose?: () => void;
}

const PopupBox: React.FC<PopupBoxProps> = ({
  active,
  children,
  className,
  popupClassName,
  containerId,
  effect = 'default',
  onClose,
}) => {
  const dispatch = useTypedDispatch();
  const rendered = useRef<boolean>(false);
  const transitionClassName = effect === 'default' ? 'popup-box' : `popup-${effect}`;

  const handleClickWrapper = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 2 && e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  useEffect(() => {
    if (rendered.current) {
      dispatch(active ? incrementPopup() : decrementPopup());
    }
    rendered.current = true;
  }, [active]);

  const Children = (
    <CSSTransition
      classNames={transitionClassName}
      timeout={350}
      in={active}
      mountOnEnter
      unmountOnExit
    >
      <div
        className={clsx('popup-box custom-scrollbar', `popup-box-${effect}`, className)}
      >
        <div
          className={clsx('popup-box__scrollable', popupClassName || 'popup-box__fade')}
          onMouseDown={handleClickWrapper}
          data-popup-scrollable
        >
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child)) {
              if (child.type !== Popup) return child;
              return React.cloneElement(child as ReactElement<any>, { onClose });
            }
            return null;
          })}
        </div>
      </div>
    </CSSTransition>
  );
  const container = document.getElementById(containerId || 'app');

  return container ? ReactDOM.createPortal(Children, container) : null;
};

export default PopupBox;
