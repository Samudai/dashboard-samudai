import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import CloseButton from 'ui/CloseButton/CloseButton';
import './Popup.scss';

interface PopupProps {
  className?: string;
  children: React.ReactNode;
  onClose?: () => void;
  header?: () => JSX.Element;
}

const Popup: React.FC<PopupProps> = ({
  className,
  children,
  header: Header,
  onClose,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  const onClickOutside = (e: MouseEvent) => {
    const popup = ref.current;
    if(popup && !e.composedPath().includes(popup) && onClose) {
      onClose();
    }
  };

  useEffect(() => {
    window.addEventListener("mousedown", onClickOutside, true);
    return () => window.removeEventListener("mousedown", onClickOutside, true);
  }, []);

  return (
    <div className={clsx('popup', className)} ref={ref}>
      <header className="popup__header">
        {Header && <Header />}
        {onClose && <CloseButton className="popup__close" onClick={onClose} />}
      </header>
      <div className="popup__body">{children}</div>
    </div>
  );
};

export default Popup;
