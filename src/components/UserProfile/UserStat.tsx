import PeopleIcon from 'ui/SVG/PeopleIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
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
            {images.map(dao => (
              <li className={styles.daosItem} key={dao}>
                <img src={dao} alt="dao-logo" className='img-cover' />
              </li>
            ))}
          </ul>
          <div className={styles.daosMore}>+7</div>
        </div>
      </div>
    </div>
  );
};

export default UserStat;
