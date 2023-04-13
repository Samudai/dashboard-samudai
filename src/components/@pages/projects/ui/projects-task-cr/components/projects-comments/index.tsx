import React from 'react';
import { ITemporaryComment } from '../../types';
import dayjs from 'dayjs';
import css from './projects-comments.module.scss';
import MessagePanel from 'components/message-panel';

interface ProjectsCommentsProps {
    comments: ITemporaryComment[];
    onChange: (comments: ITemporaryComment[]) => void;
}

export const ProjectsComments: React.FC<ProjectsCommentsProps> = ({ comments, onChange }) => {
    const onSubmit = (value: string) => {
        onChange([...comments, {
            created_by: {
                member_id: Date.now().toString(),
                username: 'daymere',
                name: 'Daymere',
                profile_picture: '/img/icons/user-2.png'
            },
            text: value,
            createdAt: new Date().toISOString(),
            id: Date.now().toString()
        }])
    }

    return (
        <div className={css.comments}>
            <ul className={css.comments_list}>
                {comments.map((comment) => (
                    <li className={css.comments_item} key={comment.id}>
                        <div className={css.comments_item_head}>
                            <div className={css.comments_item_img}>
                                <img
                                    className='img-cover'
                                    src={
                                        comment.created_by.profile_picture ||
                                        '/img/icons/user-4.png'
                                    }
                                    alt="user"
                                />
                            </div>
                            <p className={css.comments_item_name}>
                                {comment.created_by.name || 'Unknown'}
                            </p>
                            <p className={css.comments_item_createdAt}>
                                {dayjs(comment.createdAt).fromNow()}
                            </p>
                        </div>
                        <p className={css.comments_item_text}>{comment.text}</p>
                    </li>
                ))}
            </ul>
            <MessagePanel 
                placeholder="Add your comment"
                onSend={onSubmit}
                className={css.comments_panel} 
            />
        </div>
    );
};
