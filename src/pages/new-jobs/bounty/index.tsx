import React from 'react';
import { JobsCard, JobsHeader } from 'components/@pages/new-jobs';
import css from 'pages/new-jobs/jobs.module.scss';

const Bounty: React.FC= () => {
    return (
        <div className={css.jobs}>
            <JobsHeader 
                currentLink='Bounty'
                title="Bounty"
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
                                winners={10}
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

export default Bounty;