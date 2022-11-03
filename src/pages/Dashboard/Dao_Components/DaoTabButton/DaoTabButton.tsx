import clsx from 'clsx';
import { NavLink } from 'react-router-dom';
import './DaoTabButton.scss';

interface DaoTabButtonProps {
  className?: string;
  title: string;
  icon: JSX.Element;
  link: string;
}

const DaoTabButton: React.FC<DaoTabButtonProps> = ({
  title,
  icon,
  className, 
  link
}) => {
  return (
    <NavLink to={link} className={clsx('page-dao-btn', className)}>
      <div className="page-dao-btn__content">
        {icon}
        <span>{title}</span>
      </div>
    </NavLink>
  );
}

export default DaoTabButton;