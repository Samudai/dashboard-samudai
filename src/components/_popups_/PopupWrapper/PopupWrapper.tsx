import CloseButton from '@ui/CloseButton/CloseButton';
import clsx from 'clsx';
import './PopupWrapper.scss';

interface PopupWrapperProps {
  className?: string;
  children: React.ReactNode;
  onClose: () => void;
  header?: () => JSX.Element;
}

const PopupWrapper: React.FC<PopupWrapperProps> = ({
  className, 
  children,
  header: Header,
  onClose,
}) => {
  return (
    <div className={clsx("popup-wrapper", className)}>
      <header className="popup-wrapper__header">
        {Header && <Header />}
        <CloseButton className="popup-wrapper__close" onClick={onClose} />
      </header>
      <div className="popup-wrapper__body">
        {children}  
      </div>
    </div>
  );
}

export default PopupWrapper;