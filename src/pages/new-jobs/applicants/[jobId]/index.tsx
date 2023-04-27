import { JobsApplicant, JobsHeader } from 'components/@pages/new-jobs';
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
                            <JobsApplicant />
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default ApplicantsJob;