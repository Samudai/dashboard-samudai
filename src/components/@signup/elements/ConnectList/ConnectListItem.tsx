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
  const [apps, setApps] = useState<any>({});

  useEffect(() => {
    const apps: any = sessionStorage.getItem('apps');

    if (apps !== undefined || apps !== null) {
      const obj: any = {};
      JSON.parse(apps)?.map((i: any) => {
        const a = Object.keys(i).map((key) => {
          return key;
        });
        console.log(a[0]);
        const valu = i[a[0]];
        console.log(valu);
        obj[a[0]] = valu;
      });
      setApps(obj);
    }
  }, []);

  useEffect(() => {
    if (title.toLowerCase() === 'google calendar' && gcal) {
      setConnected(true);
    } else if (title.toLowerCase() === 'snapshot' && snapshot) {
      setConnected(true);
    }
  }, [gcal, snapshot]);

  useEffect(() => {
    function checkUserData() {
      const connectedApp = title.toLowerCase();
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
      {(!!apps && Object.keys(apps).length > 0 && !apps?.title.toLowerCase()) ||
      title.toLowerCase() === 'ethereum' ? (
        <div className="connect-list-item__content">
          <div className="connect-list-item__icon">
            {typeof icon === 'string' ? <img src={icon} alt="icon" /> : icon}
          </div>
          <p className="connect-list-item__title">{title}</p>
          {!connected
            ? !disabled &&
              !content && (
                <button className="connect-list-item__btn" onClick={onClick}>
                  Connect
                </button>
              )
            : (connected || !disabled) && (
                <span
                  className="connect-list-item__btn"
                  style={{ color: 'orange', cursor: 'default' }}
                >
                  {!!content ? content : 'Connected'}
                </span>
              )}
        </div>
      ) : (
        <div className="connect-list-item__content">
          <div className="connect-list-item__icon">
            {typeof icon === 'string' ? <img src={icon} alt="icon" /> : icon}
          </div>
          <p className="connect-list-item__title">{title}</p>

          <span
            className="connect-list-item__btn"
            style={{ color: 'orange', cursor: 'default' }}
          >
            Connected
          </span>
        </div>
      )}
    </li>
  );
};

export default ConnectListItem;
