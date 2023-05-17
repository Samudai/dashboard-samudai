import React from 'react';
import { useProfile } from 'components/@pages/new-profile/providers';
import { DaosSkeleton } from '../../profile-skeleton';
import css from './profile-prev-daos.module.scss';
import Sprite from 'components/sprite';
import { ProfileDaoItem } from '../../profile-dao-item';

export const ProfilePrevDaos = () => {
    const { loading } = useProfile();

    if(loading) {
        return <DaosSkeleton />;
    }

    return (
        <div className={css.root}>
            <h3 className={css.title}>
                <span className={css.title_text}>
                        DAOs previously worked with
                </span>
                <button className={css.title_btn}>
                    <Sprite url="/img/sprite.svg#arrow-send" />
                </button>
            </h3>

            <ul className={css.list}>
                {[1,2,3].map((item) => (
                    <li className={css.list_item} key={item}>
                        <ProfileDaoItem />
                    </li>
                ))}
            </ul>
        </div>
    );
}