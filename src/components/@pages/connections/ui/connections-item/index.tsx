import clsx from 'clsx';
import { DaoTags } from 'components/@pages/new-discovery';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import Sprite from 'components/sprite';
import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import css from './connections-item.module.scss';

interface ConnectionsItemProps {
    status?: 'featured' | 'most viewed' | 'most active';
    text?: string;  
    pending?: boolean;
}

const tags = ['Investment', 'Design', 'Content Creator', 'Protocol'];

export const ConnectionsItem: React.FC<ConnectionsItemProps> = ({
    pending,
    status,
    text
}) => {
    return (
        <div className={css.root}>
            <div className={css.head}>
                <a href="/" target="_blank" rel="noreferrer" className={css.head_img}>
                    <img
                        className="img-cover"
                        src='/img/icons/user-5.png'
                        alt="dao"
                    />
                </a>

                <div className={css.head_content}>
                    {status && (
                        <p className={clsx(
                            css.head_status,
                            css['head_status_' + status.split(' ').join('_')]
                        )}>
                            {status === "featured" && <>🚀 <span>Featured</span></>}
                            {status === "most active" && <>⚡️ <span>Most Active</span></>}
                            {status === "most viewed" && <>👀 <span>Most Viewed</span></>}
                        </p>
                    )}
                    <a href="/" target="_blank" rel="noreferrer" className={css.head_name}>
                        Rachit Manchanda
                    </a>
                    <button className={css.head_btn}>
                        <Sprite url="/img/sprite.svg#user-tick" />
                        <span>
                            Looking to Collaborate 
                        </span>
                    </button>
                </div>
            </div>

            <div className={css.tags}>
                <DaoTags tags={tags} />
                
                {text && (
                    <div className={css.text}>
                        <sup>PERSONAL MESSAGE</sup>
                        <p>{text}</p>
                    </div>
                )}
            </div>

            <div className={css.footer}>
                <div className={css.footer_left}>
                    <p className={css.footer_name}>
                        Previous DAOs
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

                {pending && (
                    <Button className={css.connectBtn} color="green">
                        <span>Accept</span>
                    </Button>
                )}

                {!pending && (
                    <div className={css.footer_right}>
                        <button className={css.footer_msgBtn}>
                            <Sprite url="/img/sprite.svg#message" />
                        </button>

                        <SettingsDropdown className={css.footer_settings}>
                            <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                            <SettingsDropdown.Item>Option 2</SettingsDropdown.Item>
                            <SettingsDropdown.Item>Option 3</SettingsDropdown.Item>
                        </SettingsDropdown>
                    </div>
                )}
            </div>
        </div>
    );
}