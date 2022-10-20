import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { NavLink, useNavigate, useParams } from 'react-router-dom';
import { changeActiveDaoName } from 'store/features/common/slice';
import { useLazyGetDaoQuery } from 'store/services/Dao/dao';
import PeopleIcon from 'ui/SVG/PeopleIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import { toast } from 'utils/toast';
import styles from './styles/UserStat.module.scss';

interface UserStatProps {}

const images = [
  '/mockup/img/daos/logo-1.png',
  '/mockup/img/daos/logo-2.png',
  '/mockup/img/daos/logo-3.png',
  '/mockup/img/daos/logo-4.png',
  '/mockup/img/daos/logo-5.png',
];

const UserStat: React.FC<UserStatProps> = (props) => {
  const [getDao] = useLazyGetDaoQuery();
  const { memberid } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [daos, setDaos] = useState<any[]>([]);

  const fetchDao = async () => {
    if (!!memberid) {
      try {
        const response = await getDao(memberid!).unwrap();
        console.log('response:', response);
        setDaos(response?.data || []);
      } catch (err: any) {
        toast(
          'Failure',
          5000,
          'Something went wrong in fetching total DAOs',
          err?.data?.message
        )();
      }
    }
  };
  useEffect(() => {
    fetchDao();
  }, []);

  return (
    <div className={styles.root}>
      <div className={styles.blocks}>
        <div className={styles.blocksItem}>
          <div className={styles.blocksHead}>
            <h4 className={styles.blocksTitle}>Connections</h4>
            <PersonAddIcon className={styles.blocksIcon} data-green />
          </div>
          <div className={styles.blocksData}>
            <p className={styles.blocksValue}>200+</p>
            <p className={styles.blocksPercentage} data-green>
              +2%
            </p>
          </div>
        </div>
        <div className={styles.blocksItem}>
          <div className={styles.blocksHead}>
            <h4 className={styles.blocksTitle}>Clans</h4>
            <PeopleIcon className={styles.blocksIcon} data-lavender />
          </div>
          <div className={styles.blocksData}>
            <p className={styles.blocksValue}>12</p>
            <p className={styles.blocksPercentage} data-lavender>
              +12%
            </p>
          </div>
        </div>
      </div>
      <div className={styles.daos}>
        <h3 className={styles.daosTitle}>Dao</h3>
        <div className={styles.daosGroup}>
          <ul className={styles.daosList}>
            {daos?.slice(0, 4).map((dao) => (
              <li className={styles.daosItem} key={dao}>
                <img
                  src={dao?.profile_picture || '/mockup/img/daos/logo-1.png'}
                  alt="dao-logo"
                  className="img-cover"
                  onClick={() => {
                    dispatch(changeActiveDaoName({ activeDaoName: dao?.name }));
                    navigate(`/${dao?.dao_id}/dashboard/1`);
                  }}
                />
              </li>
            ))}
          </ul>
          {daos?.length > 4 && (
            <div className={styles.daosMore}>{`+${daos.length - 4}`}</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserStat;
