import styles from './styles/AccessManagmentItem.module.scss';

interface AccessManagmentItemProps {
  title: string;
  children?: React.ReactNode;
}

const AccessManagmentItem: React.FC<AccessManagmentItemProps> = ({ title, children }) => {
  return (
    <li className={styles.root}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>{children}</div>
    </li>
  );
}

export default AccessManagmentItem;