import { useEffect } from 'react';
import { CSSTransition } from 'react-transition-group';
import { toggleScroll } from 'root/utils/use';
import { useTypedSelector } from 'hooks/useStore';
import { selectPopups } from 'store/features/popup/popupSlice';
import clsx from 'clsx';
import './Popup.scss';
import { getStatusPopup } from 'store/features/popup/handlers';

interface PopupProps {
  active: boolean;
  children: React.ReactNode;
  scrollableClass?: string;
  className?: string;
}

const Popup: React.FC<PopupProps> = ({ active, children, className, scrollableClass }) => {
  const popups = useTypedSelector(selectPopups);

  useEffect(() => {
    toggleScroll(getStatusPopup(popups));
  }, [popups]);

  return (
    <CSSTransition classNames="popup" timeout={350} in={active} mountOnEnter unmountOnExit>
      <div className={clsx('popup custom-scrollbar', className)}>
        <div className={clsx('popup__scrollable', scrollableClass)}>{children}</div>
      </div>
    </CSSTransition>
  );
};

export default Popup;
