import { useRef } from 'react';
import clsx from 'clsx';
import CloseButton from 'ui/@buttons/Close/Close';
import './Popup.scss';
import data from '../../EventCreate/data';

interface PopupProps {
  className?: string;
  children?: React.ReactNode;
  onClose?: (() => void) | null;
  header?: React.ReactNode;
  dataParentId?: string;
}

const Popup: React.FC<PopupProps> = ({
  className,
  children,
  header,
  onClose,
  dataParentId,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className={clsx('popup', className)} ref={ref} data-role="popup" data-analytics-parent={`${dataParentId}`}>
      <header className="popup__header">
        <div>{header}</div>
        {onClose && <CloseButton className="popup__close" onClick={onClose} />}
      </header>
      <div className="popup__body">{children}</div>
    </div>
  );
};

export default Popup;
