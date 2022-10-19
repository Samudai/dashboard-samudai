import React, { memo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCreateConnectionMutation } from 'store/services/userProfile/userProfile';
import Button from 'ui/@buttons/Button/Button';
import LinkIcon from 'ui/SVG/LinkIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import styles from './styles/UserControls.module.scss';

interface UserInfoProps {
  call?: boolean;
  feed?: boolean;
}

const UserControls: React.FC<UserInfoProps> = memo(({ call, feed }) => {
  const { memberid } = useParams();
  const [createConnection] = useCreateConnectionMutation();
  const [connect, setConnect] = useState<boolean>(false);
  const showConnect = memberid !== getMemberId();

  const handleConnect = async () => {
    try {
      const payload = {
        sender_id: getMemberId(),
        receiver_id: memberid!,
        status: 'pending' as const,
      };
      const res = await createConnection({ connection: payload });
      setConnect(true);
      console.log(res);
    } catch (err: any) {
      toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
    }
  };

  return (
    <div className={styles.root}>
      {call && showConnect && !connect && (
        <button className={`${styles.btn} ${styles.btnCall}`} onClick={handleConnect}>
          <PersonAddIcon />
          <span>Connect</span>
        </button>
      )}
      {call && showConnect && connect && (
        <Button
          className={`${styles.btn} ${styles.btnCall}`}
          onClick={() => {}}
          color={'orange'}
        >
          {/* <PersonAddIcon /> */}
          <span>Request Sent</span>
        </Button>
      )}
      {feed && (
        <a href="/#" target="_blank" className={`${styles.btn} ${styles.btnFeed}`}>
          <LinkIcon />
          <span>Go to feed</span>
        </a>
      )}
    </div>
  );
});

export default UserControls;
