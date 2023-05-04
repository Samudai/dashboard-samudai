import React from 'react';
import { ITemporaryComment } from '../../types';
import { Comment } from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import { useAddCommentsMutation } from 'store/services/projects/totalProjects';
import MessagePanel from 'components/message-panel';
import { toast } from 'utils/toast';
import css from './projects-comments.module.scss';

export enum CommentType {
  TASK = 'task',
  PROJECT = 'project',
}

interface ProjectsCommentsProps {
    taskId: string;
    comments: Comment[];
    updateDetails: () => void;
    access?: boolean;
}

export const ProjectsComments: React.FC<ProjectsCommentsProps> = ({ 
    taskId,
    comments, 
    updateDetails,
    access,
}) => {
    const [addComment] = useAddCommentsMutation();

    const onSubmit = (value: string) => {
        let text = value.trim();
        if (text.length === 0) {
            toast('Failure', 5000, 'Input Field cannot be empty', '')();
            return;
        }
        const localData = localStorage.getItem('signUp');
        const parsedData = !!localData && JSON.parse(localData);
        const member_id = !!parsedData && parsedData.member_id;
        addComment({
            comment: {
                body: text,
                type: CommentType.TASK,
                link_id: taskId,
                author: member_id,
            },
        })
            .unwrap()
            .then((res) => {
                updateDetails();
                // emptyText();
                // setTimeout(() => {
                //     getTaskDeatils();
                //     getTaskDeatils();
                // }, 1000);
                // console.log(res);
            });
        // onChange([...comments, {
        //     created_by: {
        //         member_id: Date.now().toString(),
        //         username: 'daymere',
        //         name: 'Daymere',
        //         profile_picture: '/img/icons/user-2.png'
        //     },
        //     text: value,
        //     createdAt: new Date().toISOString(),
        //     id: Date.now().toString()
        // }])
    };

    return (
        <div className={css.comments}>
            <ul className={css.comments_list}>
                {comments.map((comment) => (
                    <li className={css.comments_item} key={comment.id}>
                        <div className={css.comments_item_head}>
                            <div className={css.comments_item_img}>
                                <img
                                    className="img-cover"
                                    src={
                                        comment.author_member?.profile_picture ||
                                        '/img/icons/user-4.png'
                                    }
                                    alt="user"
                                />
                            </div>
                            <p className={css.comments_item_name}>
                                {comment.author_member?.name || 'Unknown'}
                            </p>
                            <p className={css.comments_item_createdAt}>
                                {dayjs(comment.created_at).fromNow()}
                            </p>
                        </div>
                        <p className={css.comments_item_text}>{comment.body}</p>
                    </li>
                ))}
            </ul>
            {access && (
                <MessagePanel
                    placeholder="Add your comment"
                    onSend={onSubmit}
                    className={css.comments_panel}
                />
            )}
        </div>
    );
};
