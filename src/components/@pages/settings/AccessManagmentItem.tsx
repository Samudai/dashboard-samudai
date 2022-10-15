import clsx from 'clsx';
import styles from './styles/AccessManagmentItem.module.scss';

interface AccessManagmentItemProps {
  title: string;
  className?: string;
  children?: React.ReactNode;
}

const AccessManagmentItem: React.FC<AccessManagmentItemProps> = ({
  className,
  title,
  children,
}) => {
  return (
    <li className={clsx(styles.root, className)}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>{children}</div>
    </li>
  );
};

export default AccessManagmentItem;
