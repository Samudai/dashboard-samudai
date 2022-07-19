import { useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import clsx from 'clsx';
import { toggleScroll } from 'utils/use';
import { getStatusPopup } from 'store/features/popup/handlers';
import { selectPopups } from 'store/features/popup/popupSlice';
import { useTypedSelector } from 'hooks/useStore';
import './Popup.scss';

interface PopupProps {
  active: boolean;
  children: React.ReactNode;
  scrollableClass?: string;
  className?: string;
}

const Popup: React.FC<PopupProps> = ({
  active,
  children,
  className,
  scrollableClass,
}) => {
  const popups = useTypedSelector(selectPopups);

  useEffect(() => {
    toggleScroll(getStatusPopup(popups));
  }, [popups]);

  return (
    <CSSTransition
      classNames="popup"
      timeout={350}
      in={active}
      mountOnEnter
      unmountOnExit
    >
      <div className={clsx('popup custom-scrollbar', className)}>
        <div className={clsx('popup__scrollable', scrollableClass)}>
          {children}
        </div>
      </div>
    </CSSTransition>
  );
};

export default Popup;
