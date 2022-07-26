import clsx from 'clsx';

interface ConnectListItemProps {
  className?: string;
  icon: string | JSX.Element;
  title: string;
  onClick: () => void;
}

const ConnectListItem: React.FC<ConnectListItemProps> = ({
  icon,
  title,
  className,
  onClick,
}) => {
  return (
    <li className={clsx('connect-list-item', className)}>
      <div className="connect-list-item__content">
        <div className="connect-list-item__icon">
          {typeof icon === 'string' ? <img src={icon} alt="icon" /> : icon}
        </div>
        <p className="connect-list-item__title">{title}</p>
        <button className="connect-list-item__btn" onClick={onClick}>
          Connect
        </button>
      </div>
    </li>
  );
};

export default ConnectListItem;
