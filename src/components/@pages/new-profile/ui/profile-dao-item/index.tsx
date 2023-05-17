import { DaoTags } from 'components/@pages/new-discovery';
import React from 'react';
import { getAbbr } from 'utils/getAbbr';
import css from './profile-dao-item.module.scss';

interface ProfileDaoItemProps {

}

export const ProfileDaoItem: React.FC<ProfileDaoItemProps> = (props) => {
    return (
        <div className={css.root}>
            <div className={css.row}>
                <div className={css.img}>
                    <span>{getAbbr('Developer DAO', { separator: '_' })}</span>
                </div>

                <h3 className={css.name}>Developer DAO</h3>
            </div>

            <div className={css.tags}>
                <DaoTags tags={['Investment', 'Design', 'Content Creator', 'Protocol']} />
            </div>
        </div>
    );
}