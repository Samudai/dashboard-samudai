import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useOptIn } from '../../lib/hooks';
import { DiscussionResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs from 'dayjs';
import Button from 'ui/@buttons/Button/Button';
import ArchiveIcon from 'ui/SVG/ArchiveIcon';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import EyeIcon from 'ui/SVG/EyeIcon';
import css from './forum-post.module.scss';

interface ForumPostProps {
    small?: boolean;
    className?: string;
    data: DiscussionResponse;
}

export const ForumPost: React.FC<ForumPostProps> = ({ className, data, small = false }) => {
    const { daoid } = useParams<{ daoid: string; }>();
    const { optedIn, handleOptIn } = useOptIn(data);
    const navigate = useNavigate();

    const linkHref = `/${daoid}/forum/${data.discussion_id}`;

    const openLink = (ev: React.MouseEvent<HTMLAnchorElement>) => {
        ev.preventDefault();
        let target = ev.target as HTMLDivElement;
        if (!target.closest('button')) {
            navigate(linkHref);
        }
    };

    const { membersMore } = useMemo(() => {
        return {
            membersMore: Math.max(0, data.participants.length - 4),
        };
    }, [data]);

    const active = Math.random() - 0.5 < 0; // Only for design

    return (
        <a href={linkHref} onClick={openLink} className={clsx(css.post, small && css.postSmall, className)}>
            <div className={css.post_short}>
                <ul className={css.post_tags}>
                    {active && <li className={clsx(css.post_tags_item, css.post_new)}>New</li>}
                    <li className={css.post_tags_item}>Design</li>
                    <li className={css.post_tags_item}>Design</li>
                    <li className={css.post_tags_item}>Development</li>
                    <li className={css.post_tags_item}>Job</li>
                </ul>
                <h3 className={css.post_title}>
                    {active && <span className={css.post_new}>New</span>} {data.topic || '...'}
                </h3>
            </div>

            <p className={css.post_author}>
                <strong>By</strong>
                <img
                    src={data.created_by.profile_picture || '/img/icons/user-4.png'}
                    alt="author"
                />
                <span>{data.created_by.name || '???'}</span>
            </p>

            <p className={css.post_date}>
                <span>{dayjs(data.created_at).fromNow()}</span>
            </p>

            <div className={css.post_members}>
                {data.participants.map((item) => (
                    <img
                        src={item.profile_picture || '/img/icons/user-4.png'}
                        key={item.member_id}
                        alt="author"
                    />
                ))}
                {membersMore ? <span>+{membersMore}</span> : null}
            </div>

            <div className={css.post_info}>
                <div className={css.post_info_item}>
                    <CommentsIcon />
                    <span>NN</span>
                </div>
                <div className={css.post_info_item}>
                    <EyeIcon />
                    <span>NN</span>
                </div>
            </div>

            <div className={css.post_controls}>
                {data.closed && <p className={css.post_closed}>Closed</p>}
                {!optedIn && !data.closed && (
                    <Button className={css.post_controlsBtn} color="green" onClick={handleOptIn}>
                        <span>Join</span>
                    </Button>
                )}
                {optedIn && <p className={css.post_closed}>Joined</p>}
            </div>

            <button className={clsx(css.post_archiveBtn, active && css.post_archiveBtnAchived)}>
                <ArchiveIcon />
            </button>
        </a>
    );
};
