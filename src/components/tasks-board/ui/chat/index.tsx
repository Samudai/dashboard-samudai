import React, { useEffect } from 'react';
import clsx from 'clsx';
import dayjs from 'dayjs';
import CloseButton from 'ui/@buttons/Close/Close';
import { IMember } from 'utils/types/User';
import css from './chat.module.scss';
import { useScrollbar } from 'hooks/useScrollbar';
import { ChatPanel } from '../chat-panel';

interface ChatProps {
    data: IMember; // for der
    onClose: () => void; // for dev
}

const messages = [
    {
        author: {
            name: 'Alena',
            username: 'sdsd',
            member_id: 'sdasdsa',
            profile_picture: '/img/icons/user-3.png',
        },
        me: false,
        content: 'Can you help me?',
        created_at: '2023-04-20T11:14:02.048Z',
    },
    {
        author: {
            name: 'Alena',
            username: 'sdsd',
            member_id: 'sdasdsa',
            profile_picture: '/img/icons/user-3.png',
        },
        me: false,
        content: 'Can you help me?',
        created_at: '2023-04-20T11:18:02.048Z',
    },
    {
        author: {
            name: 'Not Alena',
            username: 'sdsd',
            member_id: 'sdasdsa',
            profile_picture: '/img/icons/user-4.png',
        },
        me: true,
        content: 'Can you help me?',
        created_at: '2023-04-20T11:20:02.048Z',
    },
    {
        author: {
            name: 'Alena',
            username: 'sdsd',
            member_id: 'sdasdsa',
            profile_picture: '/img/icons/user-3.png',
        },
        me: false,
        content: 'This new landing page, What do you think?',
        created_at: '2023-04-20T11:24:02.048Z',
    },
    {
        author: {
            name: 'Not Alena',
            username: 'sdsd',
            member_id: 'sdasdsa',
            profile_picture: '/img/icons/user-4.png',
        },
        me: true,
        content: 'Have a great working week!',
        created_at: '2023-04-20T11:26:02.048Z',
    },
];

export const Chat: React.FC<ChatProps> = ({ data, onClose }) => {
    const { isScrollbar, ref: listRef } = useScrollbar<HTMLUListElement>()

    useEffect(() => {
        if(listRef.current) {
            listRef.current.scrollTop = 9999;
        }
    }, [data]);

    return (
        <div className={css.chat}>
            <div className={css.chat_head}>
                <div className={css.chat_user}>
                    <div className={css.chat_user_img}>
                        <img
                            src={data.profile_picture || '/img/icons/user-4.png'}
                            className="img-cover"
                            alt="user"
                        />
                    </div>
                    <div className={css.chat_user_content}>
                        <h4 className={css.chat_user_name}>{data.name || 'Unknown'}</h4>
                        <p className={css.chat_user_position}>Senior UI Designer</p>
                    </div>
                </div>

                <CloseButton onClick={onClose} />
            </div>

            <div className={css.chat_content}>
                <div className={css.chat_messagesWrapper}>
                    <ul ref={listRef} className={clsx(
                        "orange-scrollbar",
                        css.chat_messagesList,
                        isScrollbar && css.chat_messagesListScrollbar,
                    )}>
                        {messages.map((item, id) => (
                            <li
                                className={clsx(css.chat_message, item.me && css.chat_messageMe)}
                                key={id}
                            >
                                <div className={css.chat_message_img}>
                                    <img
                                        src={item.author.profile_picture || '/img/icons/user-4.png'}
                                        className="img-cover"
                                        alt="user"
                                    />
                                </div>
                                <div className={css.chat_message_content}>
                                    <h4 className={css.chat_message_name}>
                                        {item.me ? 'You' : item.author.name}
                                    </h4>
                                    <p className={css.chat_message_text}>{item.content}</p>
                                    <p className={css.chat_message_date}>
                                        {dayjs(item.created_at).fromNow()}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                <ChatPanel />
            </div>
        </div>
    );
};
