import React from 'react';
import { useFetchBadges } from 'components/@pages/new-profile/lib/hooks';
import { Skeleton } from 'components/new-skeleton';
import Sprite from 'components/sprite';
import Button from 'ui/@buttons/Button/Button';
import css from './profile-badges.module.scss';

export const ProfileBadges: React.FC = () => {
    const { data, loading } = useFetchBadges();

    if (loading) {
        return (
            <Skeleton
                styles={{
                    height: 76,
                    borderRadius: 17,
                }}
            />
        );
    }

    if (data.length === 0) {
        return (
            <div className={css.badges}>
                <ul className={css.empty}>
                    <li className={css.empty_item} />
                    <li className={css.empty_item} />
                    <li className={css.empty_item} />
                    <li className={css.empty_item} />
                    <li className={css.empty_item} />
                    <li className={css.empty_item} />
                    <li className={css.empty_item} />
                    <li className={css.empty_text}>
                        <p>Your Badges Appear Here</p>
                    </li>
                    <li className={css.empty_btn}>
                        <Button className={css.credentials_btn} color="orange">
                            <Sprite url="/img/sprite.svg#mark-border" />
                            <span>Credentials</span>
                        </Button>
                    </li>
                </ul>
            </div>
        );
    }

    return (
        <div className={css.badges}>
            <ul className={css.list}>
                {[3, 3, 3, 3, 3, 3, 3, 3, 3, 3].map((count, id) => (
                    <li className={css.list_item} key={id}>
                        <div className={css.badge}>
                            <div className={css.badge_icon}>
                                <img 
                                    src="/mockup/img/badge.svg" 
                                    alt="icon" 
                                    className="img-cover" 
                                />
                            </div>

                            <p className={css.badge_count}>{count}</p>
                        </div>
                    </li>
                ))}

                <li className={css.list_item}>
                    <div className={css.badge}>
                        <div className={css.badge_bordered}>
                            <span>+5</span>
                        </div>

                        <p className={css.badge_count}>More</p>
                    </div>
                </li>

                <li className={css.list_item}>
                    <Button className={css.credentials_btn} color="orange">
                        <Sprite url="/img/sprite.svg#mark-border" />
                        <span>Credentials</span>
                    </Button>
                </li>
            </ul>
        </div>
    );
};
