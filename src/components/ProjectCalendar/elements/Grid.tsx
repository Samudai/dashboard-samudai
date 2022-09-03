import clsx from 'clsx';
import styles from '../styles/Grid.module.scss';

interface GridProps {
  children?: React.ReactNode;
}

const Grid: React.FC<GridProps> = ({ children }) => {
  return (
    <div className={styles.root}>
      <div className={clsx('orange-scrollbar', styles.scrollable)}>
        <ul className={styles.grid}>{children}</ul>
      </div>
    </div>
  );
};

export default Grid;
