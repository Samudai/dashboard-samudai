import React from 'react';
import useInput from 'hooks/useInput';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { Snapchat } from 'ui/SVG/socials';
import styles from './styles/ConnectSnapchat.module.scss';

interface ConnectSnapchatProps {
  onCloseModal?: () => void;
}

const ConnectSnapchat: React.FC<ConnectSnapchatProps> = ({ onCloseModal }) => {
  const [spaceId, setSpaceId] = useInput('');

  return (
    <React.Fragment>
      <PopupTitle
        icon={
          <div className={styles.icon}>
            <Snapchat />
          </div>
        }
        title="Connecting Snapshot"
      />
      <Input
        title="Snapshot Space ID"
        value={spaceId}
        onChange={setSpaceId}
        className={styles.input}
      />
      <Button color="green" className={styles.doneBtn} onClick={onCloseModal}>
        <span>Done</span>
      </Button>
    </React.Fragment>
  );
};

export default ConnectSnapchat;
