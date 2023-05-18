import { Skeleton } from 'components/new-skeleton';
import Sprite from 'components/sprite';
import useLoading from 'hooks/use-loading';
import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import { DaoJobsItem } from '../dao-jobs-item';
import { DaoBlockSkeleton } from '../dao-skeleton';
import css from './dao-jobs.module.scss';

interface DaoJobsProps {

}

export const DaoJobs: React.FC<DaoJobsProps> = (props) => {
    const loading = useLoading(3000);

    if(loading) {
        return (
            <>
                <Skeleton 
                    styles={{
                        maxWidth: 155,
                        height: 33,
                        borderRadius: 5,
                        marginBottom: 16,  
                    }}
                />
                
                <ul className={css.list}>
                    <li className={css.list_item}>
                        <DaoBlockSkeleton />
                    </li>

                    <li className={css.list_item}>
                        <DaoBlockSkeleton />
                    </li>
                </ul>
            </>
        )
    }

    return (
        <div className={css.root}>
            <div className={css.head}>
                <h3 className={css.head_title}>Recent Jobs</h3>
                <button className={css.head_link}>
                    <Sprite url="/img/sprite.svg#arrow-send" />
                </button>
            </div>

            <div className={css.content}>
                {false && (
                    <div className={css.empty}>
                        <img 
                            className={css.empty_img}
                            src="/img/icons/briefcase-account.svg"
                            alt="icon"
                        />
                        <p className={css.empty_text}>
                            You have no recent jobs. 
                            Create a Job.
                        </p>
                        <Button 
                            className={css.empty_btn} 
                            color="orange-outlined"
                        >
                            <span>Create a Job</span>
                        </Button>
                    </div>
                )}

                {true && (
                    <ul className={css.list}>
                        {[1,2].map((item) => (
                            <li className={css.list_item} key={item}>
                                <DaoJobsItem />
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}