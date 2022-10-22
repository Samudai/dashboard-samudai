import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { selectGcal, selectSnapshot } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';

interface ConnectListItemProps {
  className?: string;
  icon: string | JSX.Element;
  title: string;
  onClick: () => void;
  disabled?: boolean;
  content?: string;
}

const ConnectListItem: React.FC<ConnectListItemProps> = ({
  icon,
  title,
  className,
  onClick,
  disabled,
  content,
}) => {
  const gcal = useTypedSelector(selectGcal);
  const snapshot = useTypedSelector(selectSnapshot);

  useEffect(() => {
    if (title.toLocaleLowerCase() === 'google calendar' && gcal) {
      setConnected(true);
    } else if (title.toLocaleLowerCase() === 'snapshot' && snapshot) {
      setConnected(true);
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
        {!connected
          ? !disabled && (
              <button className="connect-list-item__btn" onClick={onClick}>
                Connect
              </button>
            )
          : disabled && (
              <span
                className="connect-list-item__btn"
                style={{ color: 'orange', cursor: 'default' }}
              >
                {!!content ? content : 'Connected'}
              </span>
            )}
      </div>
    </li>
  );
};

export default ConnectListItem;
