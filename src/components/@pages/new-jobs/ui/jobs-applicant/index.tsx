import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import { ChatIcon } from '../icons';
import { JobsTags } from '../jobs-tags';
import css from './jobs-applicant.module.scss';

interface JobsApplicantProps {}

export const JobsApplicant: React.FC<JobsApplicantProps> = (props) => {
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
                <Button 
                    className={css.controls_viewProfileBtn}
                    color="green" 
                >
                    <span>View Profile</span>
                </Button>
                <button className={css.controls_chatBtn}>
                    <ChatIcon />
                </button>
            </div>
        </div>
    );
};
