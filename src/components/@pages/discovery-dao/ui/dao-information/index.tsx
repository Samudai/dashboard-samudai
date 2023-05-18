import React from 'react';
import { DaoSocials } from '../dao-socials';
import { DaoTeam } from '../dao-team';
import Sprite from 'components/sprite';
import Button from 'ui/@buttons/Button/Button';
import UserSkill from 'ui/UserSkill/UserSkill';
import css from './dao-information.module.scss';
import useLoading from 'hooks/use-loading';
import { Skeleton } from 'components/new-skeleton';

interface DaoInformationProps {}

const works = ['Investment', 'Design', 'Managment', 'Development', 'Animation', 'User Research'];
const team = [
    { member_id: '1', username: '1', profile_picture: '/img/icons/user-1.png' },
    { member_id: '2', username: '2', profile_picture: '/img/icons/user-2.png' },
    { member_id: '3', username: '3', profile_picture: '/img/icons/user-3.png' },
    { member_id: '4', username: '4', profile_picture: '/img/icons/user-4.png' },
    { member_id: '5', username: '5', profile_picture: '/img/icons/user-5.png' },
    { member_id: '6', username: '6', profile_picture: '/img/icons/user-1.png' },
    { member_id: '7', username: '7', profile_picture: '/img/icons/user-2.png' },
];

export const DaoInformation: React.FC<DaoInformationProps> = (props) => {
    const isJoined = true;
    const loading = useLoading(3000);

    if(loading) {
        return (
            <div className={css.dao}>
                <Skeleton 
                    styles={{
                        height: 98,
                        borderRadius: 8,
                    }}
                />

                <Skeleton 
                    styles={{
                        height: 150,
                        borderRadius: 8,
                        marginTop: 40,
                    }}
                />

                <Skeleton 
                    styles={{
                        height: 56,
                        borderRadius: 8,
                        marginTop: 40,
                    }}
                />

                <Skeleton 
                    styles={{
                        height: 81,
                        borderRadius: 8,
                        marginTop: 40,
                    }}
                />

                <Skeleton 
                    styles={{
                        height: 56,
                        borderRadius: 8,
                        marginTop: 40,
                    }}
                />

                <div className={css.item}>
                    <div className={css.item_row}>
                        <Skeleton 
                            styles={{
                                height: 56,
                                borderRadius: 20,
                                maxWidth: 257,
                            }}
                        />

                        <Skeleton 
                            styles={{
                                marginLeft: "auto",
                                height: 56,
                                borderRadius: 20,
                                maxWidth: 257,
                            }}
                        />
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className={css.dao}>
            <header className={css.head}>
                <div className={css.head_img}>
                    <img src="/mockup/img/clan-logo-1.png" alt="dao avatar" className="img-cover" />
                </div>

                <div className={css.head_right}>
                    <div className={css.socials}>
                        <DaoSocials />

                        {!isJoined && (
                            <button className={css.aboutUsBtn}>
                                <span className={css.aboutUsBtn_img}>
                                    <img src="/img/icons/user-4.png" alt="user" className="img-cover" />
                                </span>

                                <span className={css.aboutUsBtn_text}>Get to know us</span>

                                <Sprite
                                    url="/img/sprite.svg#arrow-right"
                                    className={css.aboutUsBtn_arrow}
                                />
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {isJoined && ( 
                <div className={css.controls}>
                    <button className={css.aboutUsBtn}>
                        <span className={css.aboutUsBtn_img}>
                            <img src="/img/icons/user-4.png" alt="user" className="img-cover" />
                        </span>

                        <span className={css.aboutUsBtn_text}>Get to know us</span>

                        <Sprite
                            url="/img/sprite.svg#arrow-right"
                            className={css.aboutUsBtn_arrow}
                        />
                    </button>

                    <button className={css.controls_collaborateBtn}>
                        <Sprite url="/img/sprite.svg#collaborate" />
                        <span>Collaborate</span>
                    </button>

                    <button className={css.controls_inviteBtn}>
                        <Sprite url="/img/sprite.svg#user-add" />
                        <span>Invite</span>
                    </button>

                    <Button className={css.controls_joinBtn} color="green">
                        <span>Go to Dashboard</span>
                        <Sprite url="/img/sprite.svg#arrow-right" />
                    </Button>
                </div>
            )}

            <div className={css.item}>
                <h4 className={css.subtitle}>BIO</h4>
                <p className={css.description}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                    incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
                    nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
            </div>

            <div className={css.item}>
                <h4 className={css.subtitle}>Team</h4>

                <div className={css.item_row}>
                    <DaoTeam members={team} maxShow={6} />

                    <Button className={css.inviteBtn} color="green-outlined">
                        <Sprite url="/img/sprite.svg#user-add" />
                        <span>Invite</span>
                    </Button>
                </div>
            </div>

            <div className={css.item}>
                <h4 className={css.subtitle}>Type of work</h4>
                <ul className={css.works}>
                    {works.map((item) => (
                        <li className={css.works_item} key={item}>
                            <UserSkill skill={item} hideCross />
                        </li>
                    ))}
                </ul>
            </div>

            <div className={css.item}>
                <div className={css.item_row}>
                    
                    <div className={css.avg}>
                        <Sprite className={css.avg_icon} url="/img/sprite.svg#coin" />

                        <p className={css.avg_text}>
                            <span>Avg</span>
                            <span>Payment time</span>
                        </p>

                        <p className={css.avg_value}>
                            <span>30</span>{' '}
                            <span>Days</span>
                        </p>
                    </div>

                    <div className={css.avg}>
                        <Sprite className={css.avg_icon} url="/img/sprite.svg#coin" />

                        <p className={css.avg_text}>
                            <span>Avg</span>
                            <span>Payment time</span>
                        </p>

                        <p className={css.avg_value}>
                            <span>30</span>{' '}
                            <span>Days</span>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};
