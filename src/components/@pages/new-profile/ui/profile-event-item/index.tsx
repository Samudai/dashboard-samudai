import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import dayjs from 'dayjs';
import React from 'react';
import css from './profile-event-item.module.scss';

export const ProfileEventItem = () => {
    return (
        <div className={css.root}>
            <h4 className={css.title}>Samudai AMA</h4>
            <p className={css.location}>Discord</p>
            <p className={css.date}>
                {dayjs('2023-05-27T14:00:49.135Z').format('MMM DD | H:mm')}
            </p>
            <div className={css.row}>
                <ProjectsMember 
                    className={css.members}
                    values={[
                        { member_id: '1', username: '1', profile_picture: '/img/icons/user-1.png' },
                        { member_id: '2', username: '2', profile_picture: '/img/icons/user-2.png' },
                        { member_id: '3', username: '3', profile_picture: '/img/icons/user-3.png' },
                        { member_id: '4', username: '4', profile_picture: '/img/icons/user-4.png' },
                        { member_id: '5', username: '5', profile_picture: '/img/icons/user-5.png' },
                        { member_id: '6', username: '6', profile_picture: '/img/icons/user-1.png' },
                    ]}
                    disabled
                    size={20}
                    maxShow={4}
                />
                <p className={css.attending}>attending</p>
            </div>
        </div>
    );
}