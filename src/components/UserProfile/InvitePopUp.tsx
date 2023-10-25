import React, { useState } from 'react';
import { changeContributorProgress, selectContributorProgress } from 'store/features/common/slice';
import { useUpdateContributorProgressMutation } from 'store/services/userProfile/userProfile';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Loader from 'components/Loader/Loader';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import './styles/ClaimSubdomain.scss';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';

interface IProps {
    onClose: () => void;
    code: string | null;
    count: number;
}
const Invite: React.FC<IProps> = ({ onClose, code, count }) => {
    const [load, setLoad] = useState<boolean>(false);
    const url = `${window.location.origin}/invite/member/${code}`;

    const dispatch = useTypedDispatch();
    const contributorProgress = useTypedSelector(selectContributorProgress);
    const [updateContributorProgress] = useUpdateContributorProgressMutation();

    const handleCopyToClipboard = () => {
        navigator.clipboard.writeText(url);
        toast('Success', 5000, 'Copied to clipboard', '')();
        if (!contributorProgress.invite_members) {
            updateContributorProgress({
                memberId: getMemberId(),
                itemId: ActivityEnums.ContributorItems.INVITE_MEMBERS,
            })
                .unwrap()
                .then(() => {
                    dispatch(
                        changeContributorProgress({
                            contributorProgress: { ...contributorProgress, invite_members: true },
                        })
                    );
                    mixpanel.track('contributor_invite_friend', {
                        member_id: getMemberId(),
                        timestamp: new Date().toUTCString(),
                    });
                })
                .catch((err) => console.log(err));
        }
        mixpanel.track('member_invite', {
            member_id: getMemberId(),
            timestamp: new Date().toUTCString(),
            invite_link: url,
        });
    };

    return (
        <>
            {
                <Popup className="add-payments add-payments_complete">
                    <PopupTitle
                        className="add-payments__title"
                        icon="/img/icons/complete.png"
                        title={'Invite'}
                    />
                    {/* <div className="add-payments__mark">
            <MarkIcon />
          </div> */}
                    <div style={{ display: 'flex' }}></div>

                    <span style={{ color: 'white', marginTop: '40px' }}>
                        You have invited {count} members to join your Samudai.
                    </span>

                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'row',
                            margin: '40px',
                            gap: '20px',
                            alignItems: 'center',
                        }}
                    >
                        <div style={{ width: '400px' }}>
                            <Input
                                value={url}
                                // className={styles.inputTitle}
                                placeholder="Invite Code..."
                                onChange={() => {}}
                                disabled
                            />
                        </div>
                        {/* <div>
              <Button
                // className={clsx(styles.add - payments__complete - btn, styles.marginTop)}
                color="orange"
                style={{ width: '100px' }}
                onClick={() => {}}
              >
                <span>Copy</span>
              </Button>
            </div> */}
                    </div>

                    <div style={{ minWidth: '30px' }}>
                        <Button
                            // className={clsx(styles.add - payments__complete - btn, styles.marginTop)}
                            color="green"
                            style={{ width: '100px' }}
                            onClick={() => {
                                handleCopyToClipboard();
                            }}
                        >
                            <span>Copy</span>
                        </Button>
                    </div>
                </Popup>
            }
            {load && <Loader />}
        </>
    );
};

export default Invite;
