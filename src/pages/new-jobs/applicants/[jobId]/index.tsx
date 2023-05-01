import { JobsApplicant, JobsHeader, JobsProfileModal, JobsSubmissionModal } from 'components/@pages/new-jobs';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import usePopup from 'hooks/usePopup';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import css from './applicants-job.module.scss';

interface ApplicantsJobProps {

}

const ApplicantsJob: React.FC<ApplicantsJobProps> = (props) => {
    const {
        jobId,
        jobType
    } = useParams<{
        jobId: string;
        jobType: string;
    }>();
    const profileModal = usePopup<{
        profileId: string;
    }>();
    const submissionModal = usePopup<{

    }>();
    const navigate = useNavigate();

    useEffect(() => {
        const type = jobType?.toLowerCase();
        if(type !== 'bounty' && type !== 'tasks') {
            return navigate('/jobs/applicants')
        }
    }, [jobType]);
    
    return (
        <div className={css.applicants}>    
            <JobsHeader
                title="Customer Experience Designer"
                currentLink={["Applicants", "Customer Experience Designer"]}
                controls={{
                    filter: true,
                }}
            />

            <div className="container">
                <ul className={css.list}>
                    {Array.from({ length: 5 }).map((_, id) => (
                        <li className={css.list_item} key={id}>
                            <JobsApplicant 
                                onViewProfile={jobType?.toLowerCase() === "tasks"  
                                    ? profileId => profileModal.open({ profileId })
                                    : undefined}
                                onSubmission={jobType?.toLowerCase() === "bounty"  
                                    ? submissionModal.open
                                    : undefined}
                            />
                        </li>
                    ))}
                </ul>
            </div>

            <PopupBox 
                active={profileModal.active}
                onClose={profileModal.close}
                effect="side"
                children={
                    <JobsProfileModal 
                        profileId={profileModal.payload?.profileId!}
                        onClose={profileModal.close}
                    />
                }
            />

            <PopupBox 
                active={submissionModal.active}
                onClose={submissionModal.close}
                effect="side"
                children={
                    <JobsSubmissionModal 
                        onClose={submissionModal.close}
                    />
                }
            />
        </div>
    );
}

export default ApplicantsJob;