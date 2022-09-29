import { Provider } from '@samudai_xyz/gateway-consumer-types/dist/types/payment/types';
import clsx from 'clsx';
import { IPaymentProvider } from 'root/@types/Payments';
import Select from 'ui/@form/Select/Select';
import styles from '../styles/Select.module.scss';

interface ProviderSelectProps {
  className?: string;
  active: IProviderList;
  providers: IProviderList[];
  onClickProvider: (provider: IProviderList) => void;
}
interface IProviderList {
  id: number;
  name: string;
}

const ProviderSelect: React.FC<ProviderSelectProps> = ({
  active,
  providers,
  onClickProvider,
  className,
}) => {
  return (
    <Select className={clsx(styles.root, className)} closeClickOuside closeClickItem>
      <Select.Button className={styles.btn}>
        <div className={styles.content}>
          <img src={'/img/providers/gnosis.svg'} alt="provider" className={styles.icon} />
          <p className={styles.name}>{active?.name}</p>
        </div>
      </Select.Button>
      <Select.List className={styles.list}>
        {providers.map((provider) => (
          <Select.Item
            key={provider.id}
            className={styles.item}
            onClick={onClickProvider.bind(null, provider)}
          >
            <div className={styles.content}>
              <img
                src={'/img/providers/gnosis.svg'}
                alt="provider"
                className={styles.icon}
              />
              <p className={styles.name}>{provider?.name}</p>
            </div>
          </Select.Item>
        ))}
      </Select.List>
    </Select>
  );
};

export default ProviderSelect;
