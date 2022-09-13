import clsx from 'clsx';
import { IChainList } from 'store/services/payments/model';
import Select from 'ui/@form/Select/Select';
import styles from '../styles/Select.module.scss';

interface ProviderSelectProps {
  className?: string;
  active: IChainList;
  providers: IChainList[];
  onClickProvider: (provider: IChainList) => void;
}

const ChainSelect: React.FC<ProviderSelectProps> = ({
  active,
  providers,
  onClickProvider,
  className,
}) => {
  return (
    <>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          marginTop: '20px',
        }}
      >
        <h5 className="ui-input__title" data-role="title">
          Chain
        </h5>
      </div>
      <Select className={clsx(styles.root, className)} closeClickOuside closeClickItem>
        <Select.Button className={styles.btn}>
          <div className={styles.content}>
            <img
              src={'/img/providers/gnosis.svg'}
              alt="provider"
              className={styles.icon}
            />
            <p className={styles.name}>{active.currency}</p>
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
                <p className={styles.name}>{provider.currency}</p>
              </div>
            </Select.Item>
          ))}
        </Select.List>
      </Select>
    </>
  );
};

export default ChainSelect;
