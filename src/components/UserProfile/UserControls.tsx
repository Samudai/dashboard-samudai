import React, { memo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useCreateConnectionMutation } from 'store/services/userProfile/userProfile';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import LinkIcon from 'ui/SVG/LinkIcon';
import LockIcon from 'ui/SVG/LockIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import ClaimSubdomain from './ClaimSubdomain';
import styles from './styles/UserControls.module.scss';

interface UserInfoProps {
  call?: boolean;
  feed?: boolean;
}

const UserControls: React.FC<UserInfoProps> = memo(({ call, feed }) => {
  const { memberid } = useParams();
  const subDomain = usePopup();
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
        <button className={styles.claimBtn} onClick={subDomain.open}>
          <LinkIcon />
          {/* <LockIcon /> */}
          <span>Claim Subdomain</span>
        </button>
      )}
      <PopupBox active={subDomain.active} onClose={subDomain.close}>
        <ClaimSubdomain onClose={subDomain.close} />
      </PopupBox>
    </div>
  );
});

export default UserControls;
