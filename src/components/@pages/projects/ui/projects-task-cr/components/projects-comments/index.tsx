import React, { useEffect, useMemo, useState } from 'react';
import { ITemporaryComment } from '../../types';
import { Comment } from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import { useAddCommentsMutation } from 'store/services/projects/totalProjects';
import MessagePanel from 'components/message-panel';
import { toast } from 'utils/toast';
import css from './projects-comments.module.scss';
import { useGetMemberByIdMutation } from 'store/services/userProfile/userProfile';
import { getMemberId } from 'utils/utils';
import { IMember } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';
import { useTypedSelector } from 'hooks/useStore';
import { selectMemberData } from 'store/features/common/slice';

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
    comments: allComments, 
    updateDetails,
    access,
}) => {
    const [comments, setComments] = useState<Comment[]>(allComments || []);

    const member_id = getMemberId();
    const memberData = useTypedSelector(selectMemberData);
    const [addComment] = useAddCommentsMutation();

    const myDetails = useMemo(() => {
        return {
            member_id,
            name: memberData?.name || '',
            profile_picture: memberData?.profile_picture || '',
            username: memberData?.username || '',
        }
    }, [memberData, member_id])

    const onSubmit = (value: string) => {
        let text = value.trim();
        if (text.length === 0) {
            toast('Failure', 5000, 'Input Field cannot be empty', '')();
            return;
        }
        const payload = {
            body: text,
            type: CommentType.TASK,
            link_id: taskId,
            author: member_id,
        }
        const oldComments = [...comments];
        setComments([...comments, {
            ...payload,
            id: '100',
            author_member: myDetails,
            created_at: Date.now().toString()
        }])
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
            })
            .catch((err) => {
                setComments(oldComments)
            })
    };

    useEffect(() => {
        if (allComments?.length) setComments(allComments)
    }, [allComments])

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
