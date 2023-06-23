import React from 'react';
import { DiscussionResponse } from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import EyeIcon from 'ui/SVG/EyeIcon';
import UpdateIcon from 'ui/SVG/UpdateIcon';
import css from './forum-post-info.module.scss';

interface ForumPostInfoProps {
    views: number;
    comments: number;
    author: DiscussionResponse['created_by'];
    lastUpdated: string | undefined;
}

export const ForumPostInfo: React.FC<ForumPostInfoProps> = ({
    views,
    comments,
    author,
    lastUpdated,
}) => {
    return (
        <div className={css.info}>
            <ul className={css.info_list}>
                <li className={css.list_block}>
                    <div className={css.list_block_box}>
                        <EyeIcon className={css.list_block_icon} />
                        <h3 className={css.list_block_value}>{views}</h3>
                        <p className={css.list_block_description}>Views</p>
                    </div>
                </li>

                <li className={css.list_block}>
                    <div className={css.list_block_box}>
                        <CommentsIcon className={css.list_block_icon} />
                        <h3 className={css.list_block_value}>{comments}</h3>
                        <p className={css.list_block_description}>Comments</p>
                    </div>
                </li>

                <li className={css.list_block}>
                    <div className={css.list_block_box}>
                        <img
                            src={author.profile_picture || '/img/icons/user-5.png'}
                            className={css.list_block_picture}
                            alt="user"
                        />
                        <p className={css.list_block_name}>
                            <strong>By</strong> {author.name || '???'}
                        </p>
                        <p className={css.list_block_description}>Last comment</p>
                    </div>
                </li>

                <li className={css.list_block}>
                    <div className={css.list_block_box}>
                        <UpdateIcon className={css.list_block_icon} />
                        <h3 className={`${css.list_block_value} ${css.list_block_valueSmall}`}>
                            {dayjs(lastUpdated).fromNow() || 'a few seconds ago'}
                        </h3>
                        <p className={css.list_block_description}>Last Update</p>
                    </div>
                </li>
            </ul>
        </div>
    );
};
