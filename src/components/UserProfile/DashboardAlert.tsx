import React, { useState } from 'react';
import Confetti from 'react-confetti';
import { Subdomain } from '@samudai_xyz/web3-sdk';
import clsx from 'clsx';
import { selectProvider, selectUserName } from 'store/features/common/slice';
import { useUpdateSubDomainMutation } from 'store/services/userProfile/userProfile';
import useInput from 'hooks/useInput';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import MarkIcon from 'ui/SVG/MarkIcon';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import './styles/ClaimSubdomain.scss';

interface IProps {
  onClose: () => void;
}
const DashboardAlert: React.FC<IProps> = ({ onClose }) => {
  const [load, setLoad] = useState<boolean>(false);
  const [confetti, setConfetti] = useState<boolean>(false);
  const [link, setLink, _, clearLink] = useInput('');
  const [sure, setSure] = useState<boolean>(false);
  const [show, setShow] = useState<boolean>(true);
  const [updateSubDomain] = useUpdateSubDomainMutation();
  const userName = useTypedSelector(selectUserName);
  const provider = useTypedSelector(selectProvider);

  return (
    <>
      {
        <Popup className="add-payments add-payments_complete">
          <PopupTitle
            className="add-payments__title"
            icon="/img/icons/complete.png"
            title={'No DAOs found for you'}
          />
          {/* <div className="add-payments__mark">
            <MarkIcon />
          </div> */}
          <div style={{ display: 'flex' }}></div>

          <span style={{ color: '#e3625a', marginTop: '20px', alignContent: 'center' }}>
            Your DAO has not onboarded on Samudai, please ask your admin to complete
            onboarding
          </span>

          <div style={{ marginTop: '50px', minWidth: '30px' }}>
            <Button
              // className={clsx(styles.add - payments__complete - btn, styles.marginTop)}
              color="orange"
              style={{ width: '100px' }}
              onClick={() => {
                onClose();
              }}
            >
              <span>Okay</span>
            </Button>
          </div>
        </Popup>
      }
      {load && <Loader />}
    </>
  );
};

export default DashboardAlert;
