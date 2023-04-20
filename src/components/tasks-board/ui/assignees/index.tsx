import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import { useMembers } from 'hooks/use-members';
import { useScrollbar } from 'hooks/useScrollbar';
import Popup from 'components/@popups/components/Popup/Popup';
import CloseButton from 'ui/@buttons/Close/Close';
import { IMember } from 'utils/types/User';
import css from './assignees.module.scss';
import { Chat } from '../chat';

interface AssigneesProps {}

export const Assignees: React.FC<AssigneesProps> = (props) => {
    const { list, handleChange } = useMembers(); // For dev
    const [chat, setChat] = useState<IMember | null>(null);
    const { ref, isScrollbar } = useScrollbar<HTMLUListElement>();

    useEffect(() => {
        handleChange({ target: { value: 'a' } } as any);
    }, []);

    return (
        <Popup className={css.assignees}>
            <div className={css.assignees_head}>
                <h2 className={css.assignees_title}>Assignees</h2>
                <CloseButton className={css.assignees_closeBtn} onClick={() => {}} />
            </div>
            <ul
                ref={ref}
                className={clsx(
                    'orange-scrollbar',
                    css.assignees_list,
                    isScrollbar && css.assignees_listScrollbar
                )}
            >
                {list.map((item) => (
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
                                <p className={css.assignees_user_position}>Senior UI Designer</p>
                            </div>
                        </div>
                        <div className={css.assignees_info}>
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
                        </div>
                    </li>
                ))}
            </ul>
            {chat && (
                <Chat data={chat} onClose={() => setChat(null)} />
            )}
        </Popup>
    );
};
