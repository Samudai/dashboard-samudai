import clsx from 'clsx';
import { IPaymentWallet } from 'utils/types/Payments';
import Select from 'ui/@form/Select/Select';
import styles from '../styles/Select.module.scss';

interface WalletSelectProps {
  active: IPaymentWallet;
  wallets: IPaymentWallet[];
  onClickWallet: (wallet: IPaymentWallet) => void;
  className?: string;
}

const WalletSelect: React.FC<WalletSelectProps> = ({
  active,
  onClickWallet,
  wallets,
  className,
}) => {
  return (
    <Select className={clsx(styles.root, className)} closeClickItem closeClickOuside>
      <Select.Button arrow className={styles.btn}>
        <div className={styles.content}>
          <div className={styles.icon}>
            <img src={active.icon} alt="icon" />
          </div>
          <p className={styles.name}>{active.name}</p>
        </div>
      </Select.Button>
      <Select.List className={styles.list}>
        {wallets.map((wallet) => (
          <Select.Item
            key={wallet.id}
            className={styles.item}
            onClick={() => onClickWallet(wallet)}
          >
            <div className={styles.content}>
              <div className={styles.icon}>
                <img src={wallet.icon} alt="icon" />
              </div>
              <p className={styles.name}>{wallet.name}</p>
            </div>
          </Select.Item>
        ))}
      </Select.List>
    </Select>
  );
};

export default WalletSelect;
