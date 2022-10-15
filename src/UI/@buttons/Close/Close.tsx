import CloseIcon from 'ui/SVG/CloseIcon';
import clsx from 'clsx';
import './Close.scss';

interface CloseButtonProps {
  className?: string;
  onClick?: () => void;
}

const CloseButton: React.FC<CloseButtonProps> = ({
  className,
  onClick
}) => {
  return (
    <button type='button' className={clsx("close-button", className)} onClick={onClick}>
      <CloseIcon />
    </button>
  );
}

export default CloseButton;