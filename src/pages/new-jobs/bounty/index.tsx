import React from 'react';
import { JobsAddModal, JobsCard, JobsHeader } from 'components/@pages/new-jobs';
import css from 'pages/new-jobs/jobs.module.scss';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { JobsViewModal } from 'components/@pages/new-jobs/ui/jobs-view-modal';

const Bounty: React.FC= () => {
    const addModal = usePopup();
    const viewModal = usePopup<{  
        jobId: string;
        apply_tab: boolean;
        type: 'task' | 'bounty';
    }>();
    
    return (
        <div className={css.jobs}>
            <JobsHeader 
                currentLink='Bounty'
                title="Bounty"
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
                                winners={10}
                                onApply={(jobId) => viewModal.open({ jobId, apply_tab: true, type: 'bounty' })}
                                onView={(jobId) => viewModal.open({ jobId, apply_tab: false, type: 'bounty' })}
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
                        type="bounty"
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

export default Bounty;