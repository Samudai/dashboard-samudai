import React from 'react';
import Popup from 'components/@popups/components/Popup/Popup';
import css from './collaboration-pass-modal.module.scss';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { changeDaoProgress, selectActiveDao, selectDaoProgress } from 'store/features/common/slice';
import { useUpdateDaoProgressMutation } from 'store/services/Dao/dao';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';
import { toast } from 'utils/toast';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { getMemberId } from 'utils/utils';

interface CollaborationPassModalProps {
    onClose?: () => void;
}

export const CollaborationPassModal: React.FC<CollaborationPassModalProps> = ({ onClose }) => {
    const daoProgress = useTypedSelector(selectDaoProgress);
    const activeDAO = useTypedSelector(selectActiveDao);
    const dispatch = useTypedDispatch();
    
    const [updateDaoProgress] = useUpdateDaoProgressMutation();

    const handleClick = () => {
        updateDaoProgress({
            daoId: activeDAO!,
            itemId: ActivityEnums.DAOItems.COLLABORATION_PASS_CLAIM,
        })
            .unwrap()
            .then(() => {
                dispatch(
                    changeDaoProgress({
                        daoProgress: { ...daoProgress, collaboration_pass_claim: true },
                    })
                );
                toast('Success', 50000, 'Successfully Claimed', '')();
                mixpanel.track('admin_collaboration_pass_claim', {
                    dao_id: activeDAO!,
                    member_id: getMemberId(),
                    timestamp: new Date().toUTCString(),
                });
                mixpanel.track('dao_onboarding_finish', {
                    dao_id: activeDAO!,
                    member_id: getMemberId(),
                    timestamp: new Date().toUTCString(),
                });
                onClose?.();
            })
            .catch((err) => {
                toast('Failure', 5000, 'Something went wrong', '')();
                console.log(err)
            });
    }

    return (
        <Popup className={css.root} onClose={onClose}>
            <h2 className={css.title}>
                <span>🎉</span>
                <span>Collaboration Pass Unlocked</span>
            </h2>

            <p className={css.text}>
                You can now collaborate with other DAOs on Samudai
            </p>

            <img 
              src={'/img/onboarding/collaboration-pass.png'}
              alt="screen"
              className={css.screen_image}
            />
        
            <button 
                className={css.button} 
                onClick={handleClick}
            >
                Checkout Now!
            </button>
        </Popup>
    );
};
