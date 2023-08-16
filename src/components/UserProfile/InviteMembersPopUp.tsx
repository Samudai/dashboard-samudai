import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import clsx from 'clsx';
import { changeDaoProgress, selectActiveDao, selectDaoProgress } from 'store/features/common/slice';
import { useCreateInviteMutation, useUpdateDaoProgressMutation } from 'store/services/Dao/dao';
import { useLazyGetProjectAccessQuery } from 'store/services/projects/totalProjects';
import useInput from 'hooks/useInput';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import AccessManagmentItem from 'components/@pages/settings/AccessManagmentItem';
import styles from 'components/@pages/settings/styles/SelectRole.module.scss';
import { selectRoleStyles1 } from 'components/@pages/settings/utils/select-role.styles';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import mixpanel from 'utils/mixpanel/mixpanelInit';
import { toast } from 'utils/toast';
import { getMemberId } from 'utils/utils';
import './styles/ClaimSubdomain.scss';
import { ActivityEnums } from '@samudai_xyz/gateway-consumer-types';

interface IProps {
    onClose: () => void;
}
const InviteMembersPopUp: React.FC<IProps> = ({ onClose }) => {
    const [list, setList] = useState<any[]>([]);
    const [invite, setInvite] = useState<string>('');
    const [link, setLink] = useState<string>('');
    const activeDAO = useTypedSelector(selectActiveDao);
    const daoProgress = useTypedSelector(selectDaoProgress);
    const dispatch = useTypedDispatch();

    const [createInvite] = useCreateInviteMutation();
    const [updateDaoProgress] = useUpdateDaoProgressMutation();

    useEffect(() => {
        createInvite({
            dao_id: activeDAO!,
            created_by: getMemberId(),
        })
            .unwrap()
            .then((res) => {
                setLink(window.location.origin + '/i/dm/' + res.data?.dao_invite);
            })
            .catch((err) => {
                console.error(err);
            });
    }, [activeDAO]);

    const handleCopyToClipboard = () => {
        navigator.clipboard.writeText(link);
        toast('Success', 2000, 'Invite Link Copied', '')();
        if (!daoProgress.invite_members) {
            updateDaoProgress({daoId: activeDAO!, itemId: ActivityEnums.DAOItems.INVITE_MEMBERS})
                .unwrap()
                .then(() => {
                    dispatch(changeDaoProgress({
                        daoProgress: {...daoProgress, invite_members: true}
                    }))
                    mixpanel.track('admin_invite_members', {
                        dao_id: activeDAO!,
                        member_id: getMemberId(),
                        timestamp: new Date().toUTCString(),
                    });
                })
                .catch((err) => console.log(err))
        }
        mixpanel.track('dao_invite', {
            member_id: getMemberId(),
            timestamp: new Date().toUTCString(),
            dao_id: activeDAO,
            invite_link: link,
        });
        onClose?.();
    };
    return (
        <>
            {
                <Popup
                    className="add-payments add-payments_complete"
                    dataParentId="invite_members_modal"
                >
                    <PopupTitle
                        className="add-payments__title"
                        icon="/img/icons/complete.png"
                        title={'Invite Members to DAO'}
                    />
                    {!!link && (
                        <>
                            <div
                                style={{
                                    width: '98%',
                                    marginTop: '20px',
                                    background: '#1f2123',
                                    height: '60px',
                                    lineHeight: 2.4,
                                    borderRadius: '15px',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                }}
                            >
                                <span style={{ color: '#52585e', padding: '15px' }}>{link}</span>
                            </div>
                            <div style={{ marginTop: '30px', minWidth: '30px' }}>
                                <Button
                                    color="green"
                                    style={{ width: '100px' }}
                                    onClick={handleCopyToClipboard}
                                    data-analytics-click="copy_button"
                                >
                                    <span>Copy</span>
                                </Button>
                            </div>
                        </>
                    )}
                </Popup>
            }
        </>
    );
};

export default InviteMembersPopUp;