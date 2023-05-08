import React, { useEffect, useState } from 'react';
import { MessageResponse } from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import LikeIcon from 'ui/SVG/LikeIcon';
import { previewFile } from 'utils/fileupload/fileupload';
import css from './forum-comments-item.module.scss';
import clsx from 'clsx';

interface ForumCommentsItemProps {
    data: MessageResponse;
}

export const ForumCommentsItem: React.FC<ForumCommentsItemProps> = ({ data }) => {
    const [imageUrl, setImageUrl] = useState('');

    const fetchImage = async () => {
        const imageurl = await previewFile(data.attachment_link!, data.content!);
        setImageUrl(imageurl);
    };

    useEffect(() => {
        if (!!data.attachment_link) {
            fetchImage();
        }
    }, []);

    return (
        <div className={css.comment}>
            <div className={css.comment_head}>
                <div className={css.comment_author}>
                    <img
                        src={data.sender?.profile_picture || '/img/icons/user-4.png'}
                        className="img-cover"
                        alt="user"
                    />
                    <span>{data.sender?.name || 'Unknown'}</span>
                </div>
                <p className={css.comment_date}>{dayjs(data.created_at).fromNow()}</p>
            </div>
            {data.type === 'text' && <p className={css.comment_content}>{data.content}</p>}
            {data.type === 'file' && !!data.content && (
                <>
                    <a href={imageUrl} download={data.content} className={clsx(
                        css.comment_content,
                        css.comment_contentLink
                    )}>{data.content}</a>
                    <img className={css.comment_attachment} src={imageUrl} alt={data.content} />
                </>
            )}
            {/* <div className={css.comment_controls}>
                <button className={css.comment_likeBtn}>
                    <LikeIcon />
                    <span>NN</span>
                </button>
            </div> */}
        </div>
    );
};
