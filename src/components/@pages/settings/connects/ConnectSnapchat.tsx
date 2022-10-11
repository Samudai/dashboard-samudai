import React from 'react';
import { useParams } from 'react-router-dom';
import { selectActiveDao } from 'store/features/common/slice';
import { useSnapshotAuthMutation } from 'store/services/Login/login';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { Snapchat } from 'ui/SVG/socials';
import styles from './styles/ConnectSnapchat.module.scss';

interface ConnectSnapchatProps {
  onCloseModal?: () => void;
  fetch1?: () => void;
  setIsConnectedState?: (state: boolean) => React.Dispatch<React.SetStateAction<boolean>>;
}

const ConnectSnapchat: React.FC<ConnectSnapchatProps> = ({
  onCloseModal,
  fetch1,
  setIsConnectedState,
}) => {
  const [snapshotAuth] = useSnapshotAuthMutation();
  const { daoid } = useParams();
  const activeDao = useTypedSelector(selectActiveDao);
  const [spaceId, setSpaceId] = useInput('');
  const handleSubmit = () => {
    snapshotAuth({
      daoId: daoid!,
      snapshot: spaceId,
    })
      .unwrap()
      .then(() => {
        setIsConnectedState?.(true);
        fetch1 && fetch1();
        onCloseModal && onCloseModal();
      })
      .catch((err) => {
        console.log('err:', err);
      });
  };
  return (
    <React.Fragment>
      <PopupTitle
        icon={require('components/@signup/icons/Snapshot.jpeg')}
        title="Connecting Snapshot"
      />
      <Input
        title="Snapshot Space ID"
        value={spaceId}
        onChange={setSpaceId}
        className={styles.input}
      />
      <Button color="green" className={styles.doneBtn} onClick={handleSubmit}>
        <span>Done</span>
      </Button>
    </React.Fragment>
  );
};

export default ConnectSnapchat;
