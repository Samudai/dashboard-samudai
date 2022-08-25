import { useEffect, useState } from 'react';
import Sidebar from './elements/Sidebar';
import axios from 'axios';
import { IClanInfo } from 'root/@types/Clan';
import useRequest from 'hooks/useRequest';
import styles from './Clans.module.scss';
import Content from './elements/Content';
import AddMembers from './popups/AddMembers';

const Clans: React.FC = (props) => {
  const [data, setData] = useState<IClanInfo[]>([]);
  const [selected, setSelected] = useState<IClanInfo | null>(null);

  const [fetchData, loading] = useRequest(async () => {
    const { data } = await axios.get<IClanInfo[]>('/mockup/user/clans.json');
    if(data) {
      setData(data);
      setSelected(data[0])
    }
  });

  const handleSelectClan = (clan: IClanInfo) => {
    setSelected(clan);
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading || selected === null) {
    return <h2 className={styles.loading}>Loading...</h2>;
  }

  return (
    <div className={styles.root}>
      <div className={styles.table}>
        <Sidebar clan={selected} data={data} onSelectClan={handleSelectClan} />
        <Content clan={selected} />
      </div>
      <AddMembers />
    </div>
  );
};

export default Clans;
