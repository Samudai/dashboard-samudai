import Sprite from 'components/sprite';
import React from 'react';
import UserSkill from 'ui/UserSkill/UserSkill';
import css from './dao-jobs-item.module.scss';

interface DaoJobsItemProps {

}

export const DaoJobsItem: React.FC<DaoJobsItemProps> = (props) => {
    return (
        <div className={css.root}>
            <div className={css.head}>
                <h4 className={css.head_title}>Product Designer</h4>
                <p className={css.head_label}>Development</p>
                <button className={css.head_archiveBtn} disabled>
                    <Sprite url="/img/sprite.svg#archive" />
                </button>
            </div>

            <div className={css.body}>
                <div className={css.body_item}>
                    <p className={css.body_label}>Payout</p>
                    <p className={css.body_value}>200USDT</p>
                </div>

                <div className={css.body_item}>
                    <p className={css.body_label}>Min of people</p>
                    <p className={css.body_value}>6</p>
                </div>
                
                <div className={css.body_item}>
                    <p className={css.body_label}>Open to</p>
                    <p className={css.body_value}>Capitan, DAO Members</p>
                </div>
            </div>

            <div className={css.tags}>
                <ul className={css.tags_list}>
                    {['Design', 'Full Time', 'Development', 'Animation'].map((item) => (
                        <li className={css.tags_item} key={item}>
                            <UserSkill 
                                skill={item}
                                hideCross
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}