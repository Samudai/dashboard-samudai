import React, { useMemo } from 'react';
import { getDiscoveryStatus, getTagData } from '../../lib/utils';
import { UserTickIcon } from '../icons/user-tick-icon';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import Button from 'ui/@buttons/Button/Button';
import css from './discovery-card.module.scss';

interface DiscoveryCardProps {
    type: 'contributor' | 'dao';
    href: string;
    status: string;
    name: string;
    picture?: string | null;
}

const tags = ['Investment', 'Design', 'Content Creator', 'Protocol'];

export const DiscoveryCard: React.FC<DiscoveryCardProps> = ({
    picture,
    href,
    type,
    name,
    status,
}) => {
    const statusData = getDiscoveryStatus(status);
    const countHideTags = tags.length - 2;
    const nameAbbr = useMemo(
        () =>
            name
                .split(' ')
                .map((w) => w.match(/[a-z]/i)?.join('') || '')
                .slice(0, 2)
                .join('_'),
        [name]
    );

    return (
        <div className={`${css.card} ${css['card_' + type]}`}>
            <div className={css.head}>
                <a href={href} target="_blank" rel="noreferrer" className={css.head_img}>
                    {type === 'contributor' && (
                        <img
                            className="img-cover"
                            src={picture ? picture : '/img/icons/user-5.png'}
                            alt="dao"
                        />
                    )}

                    {type === 'dao' && <span>{nameAbbr}</span>}
                </a>

                <div className={css.head_content}>
                    {statusData && (
                        <p className={`${css.head_status} ${statusData.className}`}>
                            {statusData.icon} <span>{statusData.name}</span>
                        </p>
                    )}
                    <a href={href} target="_blank" rel="noreferrer" className={css.head_name}>
                        {name}
                    </a>
                    <button className={css.head_btn}>
                        <UserTickIcon />
                        <span>
                            {type === 'dao' ? 'Looking to Collaborate' : 'Looking for Opportunity'}
                        </span>
                    </button>
                </div>
            </div>

            <ul className={css.tags}>
                {tags.slice(0, 2).map((item) => {
                    const data = getTagData(item);

                    if (!data) return null;

                    return (
                        <li className={css.tags_item} key={item}>
                            <svg>
                                <use href={`/img/sprites/discovery.svg${data.icon}`}></use>
                            </svg>
                            <span style={{ color: data.color }}>{data.name}</span>
                        </li>
                    );
                })}

                {countHideTags && (
                    <li className={css.tags_item}>
                        <span>+{countHideTags} More</span>
                    </li>
                )}
            </ul>

            <div className={css.footer}>
                <div className={css.footer_left}>
                    <p className={css.footer_name}>
                        {type === 'dao' ? 'Members' : 'Previous DAOs'}
                    </p>
                    <ProjectsMember
                        className={css.footer_members}
                        values={[
                            {
                                member_id: 'sds',
                                username: 'sdsds',
                                name: 'ds',
                                profile_picture: '/img/icons/user-1.png',
                            },
                            {
                                member_id: 'sds',
                                username: 'sdsds',
                                name: 'ds',
                                profile_picture: '/img/icons/user-2.png',
                            },
                            {
                                member_id: 'sds',
                                username: 'sdsds',
                                name: 'ds',
                                profile_picture: '/img/icons/user-3.png',
                            },
                            {
                                member_id: 'sds',
                                username: 'sdsds',
                                name: 'ds',
                                profile_picture: '/img/icons/user-4.png',
                            },
                            {
                                member_id: 'sds',
                                username: 'sdsds',
                                name: 'ds',
                                profile_picture: '/img/icons/user-2.png',
                            },
                            {
                                member_id: 'sds',
                                username: 'sdsds',
                                name: 'ds',
                                profile_picture: '/img/icons/user-5.png',
                            },
                        ]}
                        maxShow={4}
                        size={36}
                        onChange={() => {}}
                        disabled
                    />
                </div>
                <Button className={css.footer_btn} color="green">
                    <span>{type === 'dao' ? 'Join' : 'Connect'}</span>
                </Button>
            </div>
        </div>
    );
};
