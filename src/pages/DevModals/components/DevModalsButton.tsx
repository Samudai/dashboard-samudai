import './DevModalsButton.scss';

interface DevModalsButtonProps {
  title: string;
  onClick(): void;
}

const DevModalsButton: React.FC<DevModalsButtonProps> = ({
  title,
  onClick,
}) => {
  return (
    <li className='dev-modals-btn'>
      <button className="dev-modals-btn__btn" onClick={onClick}>
        <span>{title}</span>
      </button>
    </li>
  );
}

export default DevModalsButton;