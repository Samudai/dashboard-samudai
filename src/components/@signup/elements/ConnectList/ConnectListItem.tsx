import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { selectGcal, selectSnapshot } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';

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
  const gcal = useTypedSelector(selectGcal);
  const snapshot = useTypedSelector(selectSnapshot);

  useEffect(() => {
    if (
      title.toLocaleLowerCase() === 'google calendar' ||
      title.toLocaleLowerCase() === 'snapshot'
    ) {
      if (gcal) {
        setConnected(true);
      } else if (snapshot) {
        setConnected(true);
      }
    }
  }, [gcal, snapshot]);

  useEffect(() => {
    function checkUserData() {
      const connectedApp = title.toLocaleLowerCase();
      const localData = localStorage.getItem(connectedApp);
      if (!!localData) {
        setConnected(localData === 'true');
      }
    }
    window.addEventListener('storage', checkUserData);
    return () => {
      window.removeEventListener('storage', checkUserData);
    };
  }, []);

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
