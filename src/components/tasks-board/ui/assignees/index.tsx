import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import { useScrollbar } from 'hooks/useScrollbar';
import Popup from 'components/@popups/components/Popup/Popup';
import CloseButton from 'ui/@buttons/Close/Close';
import css from './assignees.module.scss';
import { Chat } from '../chat';
import { IMember, SubTaskResponse, TaskResponse } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';
import { useLazyGetSubTaskDetailsQuery, useLazyGetTaskDetailsQuery } from 'store/services/projects/tasks';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import { ENV } from '@pushprotocol/restapi/src/lib/constants';
import { selectAccount } from 'store/features/common/slice';
import * as PushAPI from '@pushprotocol/restapi';
import { getMemberId } from 'utils/utils';
import store from 'store/store';
import { changeChatKey, selectChatKey } from 'store/features/chats/slice';

interface AssigneesProps {
    subtaskData?: SubTaskResponse;
    taskData?: TaskResponse;
    onClose?: () => void;
}

export const Assignees: React.FC<AssigneesProps> = ({ subtaskData, taskData, onClose }) => {
    const [members, setMembers] = useState<IMember[]>([]);
    const [chat, setChat] = useState<IMember | null>(null);
    const [pgpDecryptedKey, setPgpDecryptedKey] = useState<string>('');
    const { ref, isScrollbar } = useScrollbar<HTMLUListElement>();

    const [getTaskDetails] = useLazyGetTaskDetailsQuery();
    const [getSubTaskDetails] = useLazyGetSubTaskDetailsQuery();

    const dispatch = useTypedDispatch();
    const provider = store.getState().commonReducer.provider;
    const _signer = provider?.getSigner();
    const account = useTypedSelector(selectAccount);
    const pgpDecryptedPvtKey = useTypedSelector(selectChatKey);
    const memberId = getMemberId();

    const fetchTaskDetails = async () => {
        localStorage.setItem('_taskid', taskData?.task_id!);
        localStorage.setItem('_projectid', taskData?.project_id!);

        await getTaskDetails(taskData?.task_id!)
            .unwrap()
            .then((res) => {
                setMembers(res.data?.assignees?.filter(i => i.member_id !== memberId) || []);
            })
            .finally(() => {
                localStorage.removeItem('_taskid');
                localStorage.removeItem('_projectid');
            });
    };

    const fetchSubTaskDetails = async () => {
        localStorage.setItem('_taskid', subtaskData?.task_id!);
        localStorage.setItem('_projectid', subtaskData?.project_id!);

        await getSubTaskDetails(subtaskData?.subtask_id!)
            .unwrap()
            .then((res) => {
                setMembers(res.data?.assignees?.filter(i => i.member_id !== memberId) || []);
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
        dispatch(changeChatKey({ chatKey: newPgpDecryptedPvtKey }));
        setPgpDecryptedKey(newPgpDecryptedPvtKey);
    }

    useEffect(() => {
        if (taskData?.task_id) fetchTaskDetails()
        else if (subtaskData?.subtask_id) fetchSubTaskDetails()
    }, [taskData, subtaskData]);

    useEffect(() => {
        if (pgpDecryptedPvtKey) {
            setPgpDecryptedKey(pgpDecryptedPvtKey);
        }
        else if (account && !pgpDecryptedKey) {
            console.log('check')
            initializePush(account);
        };
    }, [subtaskData, taskData, account]);


    return (
        <Popup className={css.assignees} dataParentId='project_chat_assignees_sidebar'>
            <div className={css.assignees_head}>
                <h2 className={css.assignees_title}>Assignees</h2>
                <CloseButton className={css.assignees_closeBtn} onClick={() => onClose?.()} />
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
                        data-analytics-click='project_assignees_chat_item'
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
