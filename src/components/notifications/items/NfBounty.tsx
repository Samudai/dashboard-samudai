import clsx from 'clsx';
import { NfCard } from '../elements';
import styles from '../styles/items/NfBounty.module.scss';

interface NfBountyProps {}

const NfBounty: React.FC<NfBountyProps> = (props) => {
  return (
    <NfCard component="ul" className={styles.root}>
      <li className={clsx(styles.col, styles.colId)}>
        <p className="nf-title">№3695025684695</p>
      </li>
      <li className={clsx(styles.col, styles.colPd, styles.colDate)}>
        <p className="nf-title">May 18, 2022</p>
        <p className={clsx('nf-title', styles.time)}>09:00 PM</p>
      </li>
      <li className={clsx(styles.col, styles.colPd, styles.colSender)}>
        <p className={clsx('nf-title', styles.person)}>Sender</p>
        <p className="nf-title">Alena Williams</p>
      </li>
      <li className={clsx(styles.col, styles.colPd, styles.colRecipient)}>
        <p className={clsx('nf-title', styles.person)}>Recipient</p>
        <p className="nf-title">Phyllis Hall</p>
      </li>
      <li className={clsx(styles.col, styles.colAmount)}>
        <p className={clsx('nf-title', styles.amount)}>1550.00 $</p>
      </li>
    </NfCard>
  );
};

export default NfBounty;
