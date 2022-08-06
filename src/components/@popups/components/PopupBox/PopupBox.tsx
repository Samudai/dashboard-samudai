import { useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import clsx from 'clsx';
import { getStatusPopup } from 'store/features/popup/handlers';
import { selectPopups } from 'store/features/popup/popupSlice';
import { useTypedSelector } from 'hooks/useStore';
import { toggleScroll } from 'utils/use';
import './PopupBox.scss';

interface PopupBoxProps {
  className?: string;
  popupClassName?: string;
  active: boolean;
  children: React.ReactNode;
}

const PopupBox: React.FC<PopupBoxProps> = ({
  active,
  children,
  className,
  popupClassName,
}) => {
  const popups = useTypedSelector(selectPopups);

  useEffect(() => {
    toggleScroll(!getStatusPopup(popups));
  }, [popups]);

  return (
    <CSSTransition
      classNames="popup-box"
      timeout={350}
      in={active}
      mountOnEnter
      unmountOnExit
    >
      <div className={clsx('popup-box custom-scrollbar', className)}>
        <div
          className={clsx(
            'popup-box__scrollable',
            popupClassName || 'popup-box__fade'
          )}
        >
          {children}
        </div>
      </div>
    </CSSTransition>
  );
};

export default PopupBox;
