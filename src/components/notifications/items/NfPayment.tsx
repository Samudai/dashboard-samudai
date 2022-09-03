import clsx from 'clsx';
import Button from 'ui/@buttons/Button/Button';
import { NfCard } from '../elements';
import styles from '../styles/items/Payment.module.scss';

interface NfPaymentProps {
  controls?: boolean;
}

const NfPayment: React.FC<NfPaymentProps> = ({ controls }) => {
  return (
    <NfCard className={styles.root}>
      <ul className={styles.list}>
        <li className={clsx(styles.col, styles.colProvider)}>
          <div className={styles.provider}>
            <img src="/img/providers/gnosis.svg" alt="provider" />
          </div>
          <p className={clsx('nf-title', styles.providerTitle)}>Gnosis</p>
        </li>
        <li className={clsx(styles.col, styles.colDate)}>
          <p className={clsx('nf-title')}>May 18, 2022</p>
          <p className={clsx('nf-title', styles.time)}>09:00 PM</p>
        </li>
        <li className={clsx(styles.col, styles.colAmount)}>
          <p className="nf-title">150.00</p>
        </li>
        <li className={clsx(styles.col, styles.colCurrency)}>
          <p className="nf-title">USDT</p>
        </li>
        <li className={clsx(styles.col, styles.colName)}>
          <p className={clsx('nf-title')}>Alena Williams</p>
          <p className={clsx('nf-title', styles.id)}>@alenawilliams01</p>
        </li>
        <li className={clsx(styles.col, styles.colStatus)}>
          <p className={styles.status}>Delivered</p>
        </li>
      </ul>
      {controls && (
        <div className={styles.control}>
          <Button
            color="black"
            className={clsx(styles.controlBtn, styles.controlBtnCancel)}
          >
            <span>Cancel</span>
          </Button>
          <Button color="green" className={clsx(styles.controlBtn, styles.controlBtnPay)}>
            <span>Pay</span>
          </Button>
        </div>
      )}
    </NfCard>
  );
};

export default NfPayment;
