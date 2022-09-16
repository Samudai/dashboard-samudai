import { useEffect, useState } from 'react';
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
  useEffect(() => {
    const localData = localStorage.getItem('signUp');
    const connectedApp = title.toLocaleLowerCase();
    if (localData !== null) {
      if (!!JSON.parse(localData)[connectedApp]) {
        setConnected(true);
      }
    }
  }, [title]);

  const [connected, setConnected] = useState(false);
  return (
    <li className={clsx('connect-list-item', className)}>
      <div className="connect-list-item__content">
        <div className="connect-list-item__icon">
          {typeof icon === 'string' ? <img src={icon} alt="icon" /> : icon}
        </div>
        <p className="connect-list-item__title">{title}</p>
        {!connected ? (
          <button className="connect-list-item__btn" onClick={onClick}>
            Connect
          </button>
        ) : (
          <span
            className="connect-list-item__btn"
            style={{ color: 'orange', cursor: 'default' }}
          >
            Connected
          </span>
        )}
      </div>
    </li>
  );
};

export default ConnectListItem;
