import { JobsAddModal, JobsCard, JobsHeader, useFetchJobs } from 'components/@pages/new-jobs';
import { JobsViewModal } from 'components/@pages/new-jobs/ui/jobs-view-modal';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import usePopup from 'hooks/usePopup';
import React from 'react';
import css from './jobs.module.scss';

interface JobsProps {

}

const Jobs: React.FC<JobsProps> = () => {
    const { jobsList } = useFetchJobs();
    const addModal = usePopup();
    const viewModal = usePopup<{  
        jobId: string;
        apply_tab: boolean;
        type: 'task' | 'bounty';
    }>();

    return (
        <div className={css.jobs}>
            <JobsHeader 
                currentLink='Tasks'
                title="Tasks"
                onCreator={addModal.open}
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
                                onApply={(jobId) => viewModal.open({ jobId, apply_tab: true, type: 'task' })}
                                onView={(jobId) => viewModal.open({ jobId, apply_tab: false, type: 'task' })}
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
            <PopupBox 
                active={addModal.active}
                onClose={addModal.close}
                effect="side"
                children={
                    <JobsAddModal 
                        type="task"
                        onClose={addModal.close}
                    />
                }
            />
            <PopupBox 
                active={viewModal.active}
                onClose={viewModal.close}
                effect="side"
                children={
                    <JobsViewModal 
                        type={viewModal.payload?.type!}
                        apply_tab={viewModal.payload?.apply_tab!}
                        jobId={viewModal.payload?.jobId!}
                        onClose={viewModal.close}
                    />
                }
            />
        </div>
    );
}

export default Jobs;