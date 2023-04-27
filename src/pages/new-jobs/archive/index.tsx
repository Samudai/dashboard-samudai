import { JobsCard, JobsHeader } from 'components/@pages/new-jobs';
import React, { useEffect } from 'react';
import css from 'pages/new-jobs/jobs.module.scss';
import { useNavigate, useParams } from 'react-router-dom';

interface ArchiveProps {

}

const Archive: React.FC<ArchiveProps> = () => {
    const { jobType } = useParams<{ jobType: string }>();
    const navigate = useNavigate();

    useEffect(() => {
        let type = jobType?.toLowerCase();
        if(type !== 'bounty' && type !== 'tasks') {
            return navigate('/jobs/tasks');
        }
    }, [jobType])

    return (
        <div className={css.jobs}>
            <JobsHeader 
                currentLink='Archived Tasks'
                title="Archived Tasks"
                controls={{
                    filter: true
                }}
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
                                winners={jobType?.toLowerCase() === 'bounty' ? 10 : undefined}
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

export default Archive;