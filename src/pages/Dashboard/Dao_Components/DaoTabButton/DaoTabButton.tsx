import clsx from 'clsx';
import './DaoTabButton.scss';

interface DaoTabButtonProps {
  className?: string;
  title: string;
  icon: JSX.Element;
}

const DaoTabButton: React.FC<DaoTabButtonProps> = ({
  title,
  icon,
  className
}) => {
  return (
    <button className={clsx('page-dao-btn', className)}>
      <div className="page-dao-btn__content">
        {icon}
        <span>{title}</span>
      </div>
    </button>
  );
}

export default DaoTabButton;