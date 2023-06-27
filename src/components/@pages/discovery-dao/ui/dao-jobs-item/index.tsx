import React from 'react';
import UserSkill from 'ui/UserSkill/UserSkill';
import css from './dao-jobs-item.module.scss';
import { OpportunityResponse } from '@samudai_xyz/gateway-consumer-types';

interface DaoJobsItemProps {
    data: OpportunityResponse;
}

export const DaoJobsItem: React.FC<DaoJobsItemProps> = ({data}) => {
    return (
        <div className={css.root}>
            <div className={css.head}>
                <h4 className={css.head_title}>{data.title}</h4>
                {data?.department && <p className={css.head_label}>{data?.department}</p>}
                {/* <button className={css.head_archiveBtn} disabled>
                    <Sprite url="/img/sprite.svg#archive" />
                </button> */}
            </div>

            <div className={css.body}>
                <div className={css.body_item}>
                    <p className={css.body_label}>Payout</p>
                    <p className={css.body_value}>{data.payout?.[0]?.payout_amount} {data.payout?.[0]?.payout_currency?.name}</p>
                </div>

                <div className={css.body_item}>
                    <p className={css.body_label}>People required</p>
                    <p className={css.body_value}>{data.req_people_count}</p>
                </div>
                
                {/* <div className={css.body_item}>
                    <p className={css.body_label}>Open to</p>
                    <p className={css.body_value}>{data.open_to?.join(', ')}</p>
                </div> */}
            </div>

            <div className={css.tags}>
                <ul className={css.tags_list}>
                    {data.skills.map((item) => (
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