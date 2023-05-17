import React, { useMemo } from 'react';
import { getDiscoveryStatus, getTagData } from '../../lib/utils';
import { UserTickIcon } from '../icons/user-tick-icon';
import Button from 'ui/@buttons/Button/Button';
import css from './discovery-card.module.scss';
import { IconsList } from '../icons-list';
import { useAddDiscoveryViewMutation } from 'store/services/Discovery/Discovery';
import { DiscoveryViewRequest } from 'store/services/Discovery/model';
import { getMemberId } from 'utils/utils';
import { getAbbr } from 'utils/getAbbr';
import { DaoTags } from '../dao-tags';

interface DiscoveryCardProps {
    type: 'contributor' | 'dao';
    id: string;
    href: string;
    status?: string;
    name: string;
    tags: string[];
    open?: boolean;
    pictures: string[];
    totalPictures?: number;
    isMember?: boolean;
    profilePicture?: string | null;
}

export const DiscoveryCard: React.FC<DiscoveryCardProps> = ({
    profilePicture,
    href,
    type,
    id,
    name,
    tags,
    open,
    status,
    pictures,
    totalPictures,
    isMember
}) => {
    const statusData = status ? getDiscoveryStatus(status) : null;
    const countHideTags = tags?.length - 2;
    const memberId = getMemberId();

    const [addView] = useAddDiscoveryViewMutation();
    const nameAbbr = useMemo(
        () => getAbbr(name, {
            separator: '_'
        }),
        [name]
    );

    const handleClick = async () => {
        const payload: DiscoveryViewRequest = {
            newView: {
                type,
                link_id: id
            }
        }
        await addView(payload)
            .unwrap()
            .catch((err) => console.log(err));
    }

    return (
        <div className={`${css.container} ${statusData?.className}`}>
        <div className={`${css.card} ${css['card_' + type]}`}>
            <div className={css.head}>
                <a
                    href={href}
                    rel="noreferrer"
                    className={css.head_img}
                    onClick={handleClick}
                >
                    {type === 'contributor' && (
                        <img
                            className="img-cover"
                            src={profilePicture ? profilePicture : '/img/icons/user-5.png'}
                            alt="dao"
                        />
                    )}
                    {type === 'dao' && !profilePicture && <span>{nameAbbr}</span>}
                </a>

                <div className={css.head_content}>
                    <div style={{ height: '35px' }}>
                        {statusData && (
                            <p className={`${css.head_status} ${statusData.className}`}>
                                {statusData.icon} <span>{statusData.name}</span>
                            </p>
                        )}
                    </div>
                    <a
                        href={href}
                        rel="noreferrer"
                        className={css.head_name}
                        onClick={handleClick}
                    >
                        {name}
                    </a>
                    {type === 'dao' && open && (
                        <button className={css.head_btn}>
                            <UserTickIcon />
                            <span>Looking to Collaborate</span>
                        </button>
                    )}
                    {type === 'contributor' && open && (
                        <button className={css.head_btn}>
                            <UserTickIcon />
                            <span>Looking for Opportunity</span>
                        </button>
                    )}
                </div>
            </div>

            <ul className={css.tags}>
                {tags?.slice(0, 2).map((item) => {
                    const data = getTagData(item);

                    if (data) {
                        return (
                            <li className={css.tags_item} key={item}>
                                <svg>
                                    <use href={`/img/sprites/discovery.svg${data.icon}`}></use>
                                </svg>
                                <span style={{ color: data.color }}>{data.name}</span>
                            </li>
                        );
                    }

                    return (
                        <li className={css.tags_item} key={item}>
                            <svg>
                                <use href={`/img/sprites/discovery.svg#default`}></use>
                            </svg>
                            <span style={{ color: 'white' }}>{item}</span>
                        </li>
                    );                    
                })}

                {Boolean(countHideTags > 0) && (
                    <li className={css.tags_item}>
                        <span>+{countHideTags} More</span>
                    </li>
                )}
            </ul>
            <div className={css.tags}>
                <DaoTags tags={tags} />
            </div>

            <div className={css.footer}>
                <div className={css.footer_left}>
                    <p className={css.footer_name}>
                        {type === 'dao' ? 'Members' : 'Previous DAOs'}
                    </p>
                    <IconsList
                        className={css.footer_members}
                        values={pictures}
                        length={totalPictures}
                        maxShow={4}
                        size={36}
                    />
                </div>
                {isMember && memberId !== id && (
                    <Button className={css.footer_btn} color="orange-outlined" style={{ cursor: 'default' }}>
                        <span>{type === 'dao' ? 'Joined' : 'Connected'}</span>
                    </Button>
                )}
                {!isMember && memberId !== id && (
                    <Button className={css.footer_btn} color="green">
                        <span>{type === 'dao' ? 'Join' : 'Connect'}</span>
                    </Button>
                )}
            </div>
        </div>
        </div>
    );
};
