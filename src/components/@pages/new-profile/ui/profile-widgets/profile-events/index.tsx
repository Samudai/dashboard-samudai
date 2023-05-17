import React from 'react';
import { useFetchEvent } from 'components/@pages/new-profile/lib/hooks';
import css from './profile-events.module.scss';
import { EventsSkeleton } from '../../profile-skeleton';
import { ProfileEventItem } from '../../profile-event-item';

export const ProfileEvents = () => {
    const { finalEvents, loading, events } = useFetchEvent();

    if(loading) {
        return <EventsSkeleton />
    }
    
    return (
        <div className={css.root}>
            <h3 className={css.title}>Upcoming Events</h3>
            <ul className={css.list}>
                {[1,2,3,4,5,6].map((item) => (
                    <li 
                        className={css.list_item}
                        key={item}
                    >
                        <ProfileEventItem />
                    </li>
                ))}
            </ul>
        </div>
    );
}