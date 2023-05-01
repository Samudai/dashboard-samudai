import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import { ChatIcon } from '../icons';
import { JobsTags } from '../jobs-tags';
import css from './jobs-applicant.module.scss';

interface JobsApplicantProps {
    onViewProfile?: (profileId: string) => void;
    onSubmission?: () => void;
}

export const JobsApplicant: React.FC<JobsApplicantProps> = ({ onViewProfile, onSubmission }) => {
    return (
        <div className={css.applicant}>
            <div className={css.user}>
                <div className={css.user_image}>
                    <img src="/img/icons/user-4.png" className="img-cover" alt="avatar" />
                </div>
                <div className={css.user_content}>
                    <h4 className={css.user_name}>Phyllis Hall</h4>
                    <h4 className={css.user_position}>Product Designer</h4>
                    <h4 className={css.user_location}>Dubai, UAE</h4>
                </div>
            </div>

            <div className={css.tags}>
                <JobsTags
                    tags={[
                        'User Research',
                        'Development',
                        'UI Design',
                        'UX Design',
                        'Animation',
                        'Motion',
                        'Big Data',
                        'Managment',
                    ]}
                />
            </div>

            <div className={css.controls}>
                {onViewProfile && (
                    <Button 
                        className={css.controls_viewProfileBtn}
                        onClick={() => onViewProfile('1')}
                        color="green" 
                    >
                        <span>View Profile</span>
                    </Button>
                )}
                {onSubmission && (
                    <Button 
                        className={css.controls_viewProfileBtn}
                        onClick={onSubmission}
                        color="green" 
                    >
                        <span>View Submission</span>
                    </Button>

                )}
                <button className={css.controls_chatBtn}>
                    <ChatIcon />
                </button>
            </div>
        </div>
    );
};
