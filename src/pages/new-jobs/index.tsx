import { JobsCard, JobsHeader } from 'components/@pages/new-jobs';
import React from 'react';
import css from './jobs.module.scss';

interface JobsProps {

}

const Jobs: React.FC<JobsProps> = () => {
    
    return (
        <div className={css.jobs}>
            <JobsHeader 
                currentLink='Tasks'
                title="Tasks"
            />
            <div className="container">
                <ul className={css.jobs_list}>
                    {Array.from({ length: 6 }).map((_, id) => (
                        <li 
                            className={css.jobs_item}
                            key={id}
                        >
                            <JobsCard 
                                title='Customer Experience Designer'
                                projectName='Project Name'
                                daoName='DAO Name'
                                reviewer
                                payout={[
                                    {
                                      currency: "ETH",
                                      value: 0.5,
                                      icon: '/img/tokens/ethereum-blue.png'  
                                    },
                                    { 
                                        currency: 'USDT', 
                                        value: 1000,
                                        icon: '/img/tokens/usdt.png' 
                                    }
                                ]}
                                tags={[
                                    "User Research",
                                    "Development",
                                    "UI Design",
                                    "UX Design",
                                    "Animation",
                                    "Motion",
                                    "Big Data",
                                    "Managment",
                                ]}
                                onApply={() => {}}
                                settings={{
                                    onArchive: () => {},
                                    onSave: () => {},
                                    onEdit: () => {},
                                    onRemove: () => {},
                                }}
                            />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Jobs;