import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import { IConnectList, IConnection } from 'root/@types/Connections';
import routes from 'root/router/routes';
import useRequest from 'hooks/useRequest';
import EyeIcon from 'ui/SVG/EyeIcon';
import styles from '../styles/UserConnections.module.scss';

const UserExtraAbout = () => {
  const [connections, setConnections] = useState<IConnection[]>([]);
  const [fetchConnections, loading] = useRequest(async () => {
    const { data } = await axios.get<IConnectList>('/mockup/connections.json');
    if (data) {
      setConnections(data.connected);
    }
  });

  useEffect(() => {
    fetchConnections();
  }, []);

  return (
    <div className={styles.root}>
      <ul className={styles.connections}>
        {connections.slice(0, 6).map((conn) => (
          <li className={styles.item} key={conn.id}>
            <div className={styles.itemContent}>
              <div className={styles.itemImg}>
                <img src={conn.avatar} alt="avatar" className="img-cover" />
              </div>
              <p className={styles.itemName}>{conn.name}</p>
            </div>
            <button className={styles.itemBtn}>
              <EyeIcon />
            </button>
          </li>
        ))}
      </ul>
      <NavLink to={routes.connections} className={styles.showAll}>
        <span>Show All</span>
      </NavLink>
    </div>
  );
};

export default UserExtraAbout;
