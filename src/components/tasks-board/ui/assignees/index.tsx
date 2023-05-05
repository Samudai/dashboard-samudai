import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { useMembers } from 'hooks/use-members';
import { useScrollbar } from 'hooks/useScrollbar';
import Popup from 'components/@popups/components/Popup/Popup';
import CloseButton from 'ui/@buttons/Close/Close';
// import { IMember } from 'utils/types/User';
import css from './assignees.module.scss';
import { Chat } from '../chat';
import { IMember, TaskResponse } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';
import { useLazyGetTaskDetailsQuery } from 'store/services/projects/tasks';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { ENV } from '@pushprotocol/restapi/src/lib/constants';
import { selectChatKey } from 'store/features/chats/slice';
import { selectAccount, selectPgpDecryptedPvtKey, changePgpDecryptedPvtKey } from 'store/features/common/slice';
import { IFeedsNew } from 'store/features/messages/state';
import * as PushAPI from '@pushprotocol/restapi';
import { getMemberId } from 'utils/utils';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';
import store from 'store/store';

interface AssigneesProps {
    taskData: TaskResponse;
}

export const Assignees: React.FC<AssigneesProps> = ({ taskData }) => {
    const [members, setMembers] = useState<IMember[]>([]);
    const [chat, setChat] = useState<IMember | null>(null);
    const [pgpDecryptedKey, setPgpDecryptedKey] = useState<string>('');
    const { ref, isScrollbar } = useScrollbar<HTMLUListElement>();

    const [getDetails] = useLazyGetTaskDetailsQuery();

    const dispatch = useTypedDispatch();
    const provider = store.getState().commonReducer.provider;
    const _signer = provider?.getSigner();
    const account = useTypedSelector(selectAccount);
    const pgpDecryptedPvtKey = useTypedSelector(selectPgpDecryptedPvtKey);

    const fetchDetails = async () => {
        localStorage.setItem('_taskid', taskData?.task_id!);
        localStorage.setItem('_projectid', taskData?.project_id!);

        getDetails(taskData?.task_id!)
            .unwrap()
            .then((res) => {
                setMembers(res.data?.assignees || []);
            })
            .finally(() => {
                localStorage.removeItem('_taskid');
                localStorage.removeItem('_projectid');
            });
    };

    const initializePush = async (wallet: string) => {
        const user = await PushAPI.user.get({
            account: `eip155:${wallet}`,
            env: ENV.PROD,
        });
        let newUser: PushAPI.IUser = {} as PushAPI.IUser;
        if (!user) {
            newUser = await PushAPI.user.create({
                account: `eip155:${wallet}`,
                env: ENV.PROD,
            });
        }
        const newPgpDecryptedPvtKey = await PushAPI.chat.decryptPGPKey({
            encryptedPGPPrivateKey: user ? user.encryptedPrivateKey : newUser?.encryptedPrivateKey, 
            signer: _signer
        });
        dispatch(changePgpDecryptedPvtKey(newPgpDecryptedPvtKey));
        setPgpDecryptedKey(newPgpDecryptedPvtKey);
    }

    useEffect(() => {
        fetchDetails()
    }, [taskData]);

    useEffect(() => {
        if (pgpDecryptedPvtKey) {
            setPgpDecryptedKey(pgpDecryptedPvtKey);
        }
        else if (account && !pgpDecryptedKey) {
            initializePush(account);
        };
    }, [taskData, account]);

    return (
        <Popup className={css.assignees}>
            <div className={css.assignees_head}>
                <h2 className={css.assignees_title}>Assignees</h2>
                <CloseButton className={css.assignees_closeBtn} onClick={() => {}} />
            </div>
            {!members.length && (
                <div className={css.assignees_empty}>
                    No members assigned
                </div>
            )}
            <ul
                ref={ref}
                className={clsx(
                    'orange-scrollbar',
                    css.assignees_list,
                    isScrollbar && css.assignees_listScrollbar
                )}
            >
                {members.map((item) => (
                    <li
                        className={css.assignees_item}
                        onClick={setChat.bind(null, item)}
                        key={item.member_id}
                    >
                        <div className={css.assignees_user}>
                            <div className={css.assignees_user_img}>
                                <img
                                    src={item.profile_picture || '/img/icons/user-4.png'}
                                    className="img-cover"
                                    alt="user"
                                />
                            </div>
                            <div className={css.assignees_user_content}>
                                <h4 className={css.assignees_user_name}>
                                    {item.name || 'Unknown'}
                                </h4>
                                {/* <p className={css.assignees_user_position}>Senior UI Designer</p> */}
                            </div>
                        </div>
                        {/* <div className={css.assignees_info}>
                            <p className={css.assignees_info_date}>
                                {dayjs('2023-04-20T10:22:04.445Z').format('h:m A')}
                            </p>
                            <p
                                className={clsx(
                                    css.assignees_info_msg,
                                    css.assignees_info_msgActive
                                )}
                            >
                                12
                            </p>
                        </div> */}
                    </li>
                ))}
            </ul>
            {chat && (
                <Chat
                    data={chat}
                    pgpDecryptedPvtKey={pgpDecryptedKey}
                    account={account}
                    onClose={() => setChat(null)}
                />
            )}
        </Popup>
    );
};
