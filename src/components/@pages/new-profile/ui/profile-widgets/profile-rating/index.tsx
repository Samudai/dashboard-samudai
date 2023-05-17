import React from 'react';
import { useProfile } from 'components/@pages/new-profile/providers';
import { Skeleton } from 'components/new-skeleton';
import Sprite from 'components/sprite';
import { Stars } from 'ui/stars';
import css from './profile-rating.module.scss';
import Button from 'ui/@buttons/Button/Button';

export const ProfileRating = () => {
    const { loading } = useProfile();

    if (loading) {
        return (
            <Skeleton
                styles={{
                    height: 247,
                    borderRadius: 15,
                }}
            />
        );
    }

    if (true) {
        return (
            <div className={css.skel}>
                <h3 className={css.title}>Overall Rating</h3>

                <div className={css.skel_row}>
                    <div className={css.skel_col}>
                        <div className={css.skel_rate}>4.2</div>
                        <Stars
                            className={css.skel_stars}
                            size={19}
                            rate={3}
                            colorActive="#1F2123"
                            colorDefault="#2B2E31"
                        />
                    </div>
                    <div className={css.skel_col}>
                        <p className={css.skel_text}>
                            Let’s perform some high quality bounties for reviews.
                        </p>

                        <Button
                            className={css.skel_btn} 
                            color="orange-outlined"
                        >
                            <span>Look for Projects</span>
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={css.root}>
            <h3 className={css.title}>Overall Rating</h3>

            <div className={css.content}>
                <div className={css.content_data}>
                    <div className={css.content_data_inner}>
                        <h4 className={css.content_rating}>4.2</h4>
                        <div className={css.content_col}>
                            <Stars rate={4.2} />
                            <p className={css.content_votes}>105 Votes</p>
                        </div>
                    </div>
                </div>

                {[1, 2].map((id) => (
                    <div className={css.item} key={id}>
                        <div className={css.item_head}>
                            <div className={css.item_picture}>
                                <img
                                    src="/img/icons/user-2.png"
                                    alt="avatar"
                                    className="img-cover"
                                />
                            </div>

                            <h5 className={css.item_name}>Alena Williams</h5>

                            <Stars className={css.item_stars} rate={3} colorActive="#E6CCFF" />
                        </div>

                        <p className={css.item_text}>
                            Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet
                            sint. Velit officia consequat duis enim velit mollit. Exercitation
                            veniam consequat sunt nostrud amet.
                        </p>

                        <Sprite className={css.item_note} url="/img/sprite.svg#note" />
                    </div>
                ))}
            </div>
        </div>
    );
};
