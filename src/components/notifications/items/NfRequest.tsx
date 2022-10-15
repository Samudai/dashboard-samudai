import clsx from 'clsx';
import Button from 'ui/@buttons/Button/Button';
import { NfCard } from '../elements';
import { NfPerson } from '../elements/Components';
import styles from '../styles/items/NfRequest.module.scss';

interface NfRequestProps {
  type: 'connection' | 'cooperation';
}

const NfRequest: React.FC<NfRequestProps> = ({ type }) => {
  return (
    <NfCard component="ul" className={styles.root}>
      <li className={clsx(styles.col, styles.colPerson)}>
        <NfPerson 
          img='/img/icons/user-3.png'
          name='Phyllis Hall'
        />
      </li>
      <li className={clsx(styles.col, styles.colPd, styles.colAction)}>
        <p className="nf-title">
          {type === 'connection' && 'Incoming Connection Request'}
          {type === 'cooperation' && 'Sent you a request for cooperationt'}
        </p>
      </li>
      <li className={clsx(styles.col, styles.colPd, styles.coltime)}>
        <p className="nf-title">1h ago</p>
      </li>
      <li className={clsx(styles.col, styles.colControls)}>
        <Button
          color="black"
          className={clsx(styles.controlBtn, styles.controlBtnCancel)}
        >
          <span>Cancel</span>
        </Button>
        {type === 'connection' && (
          <Button
            color="green"
            className={clsx(styles.controlBtn, styles.controlBtnAccept)}
          >
            <span>Confirm</span>
          </Button>
        )}
        {type === 'cooperation' && (
          <Button
            color="green"
            className={clsx(styles.controlBtn, styles.controlBtnAccept)}
          >
            <span>To accept </span>
          </Button>
        )}
      </li>
    </NfCard>
  );
};

export default NfRequest;
