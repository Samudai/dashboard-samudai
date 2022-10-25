import React, { memo, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useTypedSelector } from '../../hooks/useStore';
import { selectMemberConnections } from '../../store/features/common/slice';
import {
  useCreateConnectionMutation,
  useLazyGetConnectionsByReceiverIdQuery,
  useLazyGetConnectionsBySenderIdQuery,
} from 'store/services/userProfile/userProfile';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Button from 'ui/@buttons/Button/Button';
import LinkIcon from 'ui/SVG/LinkIcon';
import LockIcon from 'ui/SVG/LockIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import ClaimSubdomain from './ClaimSubdomain';
import styles from './styles/UserControls.module.scss';

interface UserInfoProps {
  call?: boolean;
  feed?: boolean;
  subdomain?: string | null;
}

const UserControls: React.FC<UserInfoProps> = memo(({ call, feed, subdomain }) => {
  const { memberid } = useParams();
  const memberIdOnProfile = memberid;
  const memberId = getMemberId();
  const subDomain = usePopup();
  const [createConnection] = useCreateConnectionMutation();
  const [connect, setConnect] = useState<boolean>(false);
  const [newDomain, setNewDomain] = useState<string>('');
  const showConnect = memberIdOnProfile !== memberId;
  const showClaim = memberIdOnProfile === memberId;
  const connections = useTypedSelector(selectMemberConnections);
  const connectionStatus = connections!.connections?.find(
    (connection: any) => connection.member_id === memberIdOnProfile
  );

  const handleConnect = async () => {
    alert('pressed');
    try {
      const payload = {
        sender_id: memberId,
        receiver_id: memberIdOnProfile!,
        status: 'pending' as const,
      };
      const res = await createConnection({ connection: payload });
      mixpanel.track('member_connection_request', {
        sender_id: memberId,
        receiver_id: memberIdOnProfile,
        status: 'pending',
        timestamp: new Date().toUTCString(),
      });
      setConnect(true);
      console.log(res);
    } catch (err: any) {
      toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
    }
  };

  return (
    <div className={styles.root}>
      {call && showConnect && !connect && (
        <button
          className={`${styles.btn} ${styles.btnCall}`}
          onClick={
            connectionStatus?.status === 'pending' ||
            connectionStatus?.status === 'accepted'
              ? () => {}
              : handleConnect
          }
        >
          <PersonAddIcon />
          <span>
            {
              connectionStatus?.status === 'pending'
                ? 'Pending'
                : connectionStatus?.status === 'accepted'
                ? 'Connected'
                : connectionStatus?.status === 'declined'
                ? 'Connect'
                : 'Connect' //conenction status === 'revoked'
            }
          </span>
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
      {feed && showClaim && !subdomain && (
        <button className={styles.claimBtn} onClick={subDomain.open}>
          {!newDomain && <LinkIcon />}
          {/* <LockIcon /> */}
          <span>{newDomain ? newDomain : 'Claim Subdomain'}</span>
        </button>
      )}
      {feed && showClaim && !!subdomain && (
        <button className={styles.claimBtn}>
          <span>{subdomain}</span>
        </button>
      )}

      <PopupBox active={subDomain.active} onClose={subDomain.close}>
        <ClaimSubdomain onClose={subDomain.close} setNewDomain={setNewDomain} />
      </PopupBox>
    </div>
  );
});

export default UserControls;
