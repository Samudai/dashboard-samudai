import React from 'react';
import { useProfile } from 'components/@pages/new-profile/providers';
import Sprite from 'components/sprite';
import { ProfileConnectionItem } from '../../profile-connection-item';
import { ConnectionsSkeleton } from '../../profile-skeleton';
import css from './profile-connections.module.scss';

export const ProfileConnections = () => {
    const { loading } = useProfile();
    
    if(loading) {
        return <ConnectionsSkeleton />
    }

    return (
        <div className={css.root}>
            <h3 className={css.title}>
                <span className={css.title_text}>Recent Connections</span>
                <button className={css.title_btn}>
                    <Sprite url="/img/sprite.svg#arrow-send" />
                </button>
            </h3>

            <div className={css.content}>
                <ul className={css.list}>
                    {[1,2,3,4,5].map((item) => (
                        <li className={css.list_item} key={item}>
                            <ProfileConnectionItem />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}