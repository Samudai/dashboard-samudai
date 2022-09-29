import { useEffect } from 'react';
import clsx from 'clsx';
import { ethers } from 'ethers';
import { IPaymentCurrency } from 'root/@types/Payments';
import Select from 'ui/@form/Select/Select';
import styles from '../styles/CurrencySelect.module.scss';

interface CurrencySelectProps {
  className?: string;
  active: IPaymentCurrency;
  currencies: IPaymentCurrency[];
  onClickCurrency: (currency: IPaymentCurrency) => void;
}

const CurrencySelect: React.FC<CurrencySelectProps> = ({
  active,
  currencies,
  onClickCurrency,
  className,
}) => {
  return (
    <Select className={clsx(styles.root, className)} closeClickItem closeClickOuside>
      <Select.Button className={styles.btn} arrow>
        <div className={styles.content}>
          <p className={styles.name}>
            {active.currency}
            {!!active.currency
              ? ` (${ethers.utils.formatEther(active?.balance).toString().slice(0, 6)}) `
              : ''}
          </p>
        </div>
      </Select.Button>
      <Select.List className={styles.list}>
        {currencies.map((cur) => (
          <Select.Item
            key={cur.currency}
            className={styles.item}
            onClick={() => onClickCurrency(cur)}
          >
            <div className={styles.content}>
              <p className={styles.name}>{cur?.currency}</p>
            </div>
          </Select.Item>
        ))}
      </Select.List>
    </Select>
  );
};

export default CurrencySelect;
