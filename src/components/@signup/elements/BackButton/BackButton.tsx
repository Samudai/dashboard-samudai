import clsx from 'clsx';
import ArrowLeft from 'ui/SVG/ArrowLeft';
import './BackButton.scss';

interface BackButtonProps {
  className?: string;
  onClick: () => void;
}

const BackButton: React.FC<BackButtonProps> = ({ className, onClick }) => {
  return (
    <button className={clsx('modal-back-btn', className)} onClick={onClick}>
      <div className="modal-back-btn__icon">
        <ArrowLeft />
      </div>
      <p className="modal-back-btn__title">Back</p>
    </button>
  );
};

export default BackButton;
