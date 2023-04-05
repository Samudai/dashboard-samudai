import React from 'react';
import { ForumCommentsItem } from '../forum-comments-item';
import { MessageResponse } from '@samudai_xyz/gateway-consumer-types';
import css from './forum-comments.module.scss';
interface ForumCommentsProps {
    comments: MessageResponse[];
}

export const ForumComments: React.FC<ForumCommentsProps> = ({ comments }) => {
    return (
        <div className={css.comments}>
            <div className={css.comments_content}>
                <h2 className={css.comments_title}>Comments</h2>
                <ul className={css.comments_list}>
                    {comments.map(message => (
                        <ForumCommentsItem 
                            data={message}
                            key={message.message_id}
                        />
                    ))}
                    {comments.length === 0 && (
                        <p className={css.comments_nocomments}>No comments yet.</p>
                    )}
                </ul>
            </div>
        </div>
    );
};
