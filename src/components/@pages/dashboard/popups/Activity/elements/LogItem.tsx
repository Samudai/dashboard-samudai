import styles from '../styles/LogItem.module.scss';

interface LogItemProps {
  icon: string;
  children?: React.ReactNode; 
}

const LogItem: React.FC<LogItemProps> = ({ icon, children }) => {
  return (
    <li className={styles.root} data-role="item">
      <div className={styles.left}>
        <div className={styles.icon}>
          <img src={icon} alt="icon" />
        </div>
      </div>
      <div className={styles.content}>
        {children}
      </div>
    </li>
  );
}

export default LogItem;