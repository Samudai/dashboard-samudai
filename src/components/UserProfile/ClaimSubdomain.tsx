import React, { useState } from 'react';
import { Subdomain } from '@samudai_xyz/web3-sdk';
import { selectProvider, selectUserName } from 'store/features/common/slice';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import MarkIcon from 'ui/SVG/MarkIcon';
import { toast } from 'utils/toast';
import './styles/ClaimSubdomain.scss';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { getMemberId } from 'utils/utils';

interface IProps {
  onClose: () => void;
}
const ClaimSubdomain: React.FC<IProps> = ({ onClose }) => {
  const [load, setLoad] = useState<boolean>(false);
  const userName = useTypedSelector(selectUserName);
  const provider = useTypedSelector(selectProvider);
  const handleClaim = async () => {
    try {
      setLoad(true);
      const sdk = new Subdomain(provider!);
      const res = await sdk.claimSubdomain(userName);

      setLoad(false);
      if (res === true) {
        mixpanel.track('subdomain_claimed', { 
          member_id: getMemberId(),
          timestamp: new Date().toUTCString(),
          subdomain: `${userName}.samudai.xyz`
        })
        toast('Success', 50000, 'Successfully Claimed', '')();
        onClose();
      } else {
        toast('Failure', 5000, 'Something went wrong', '')();
      }
    } catch (err: any) {
      setLoad(false);
      console.log(err);
      toast('Failure', 5000, 'Something went wrong', err?.message)();
    }
  };
  return (
    <>
      {!load && (
        <Popup className="add-payments add-payments_complete">
          <PopupTitle
            className="add-payments__title"
            icon="/img/icons/complete.png"
            title={'Claim a Samudai Subdomain'}
          />
          <div className="add-payments__mark">
            <MarkIcon />
          </div>
          <p className="add-payments__thx">{userName}.samudai.eth</p>
          <Button
            className="add-payments__complete-btn"
            color="green"
            onClick={handleClaim}
          >
            <span>Claim</span>
          </Button>
        </Popup>
      )}
      {load && <Loader />}
    </>
  );
};

export default ClaimSubdomain;
