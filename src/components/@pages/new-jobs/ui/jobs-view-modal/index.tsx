import React, { useState } from 'react';
import { JobsSkills } from '../jobs-skills';
import dayjs from 'dayjs';
import { useObjectState } from 'hooks/use-object-state';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import Popup from 'components/@popups/components/Popup/Popup';
import { Editor, deserialize } from 'components/editor';
import { PayoutTotal } from 'components/payout';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import Input from 'ui/@form/Input/Input';
import css from './jobs-view-modal.module.scss';

interface JobsViewModalProps {
    jobId: string;
    apply_tab: boolean;
    type: 'task' | 'bounty';
    onClose: () => void;
}

export const JobsViewModal: React.FC<JobsViewModalProps> = ({
    apply_tab,
    jobId,
    onClose,
    type,
}) => {
    const [isApply, setIsApply] = useState(apply_tab);
    const [jobData, setJobData] = useState({
        title: 'Customer Experience Designer',
        description: deserialize(
            'Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.'
        ),
        skills: [
            'User Research',
            'UI/UX Design',
            'Managment',
            'Development',
            'Discovery',
            'Mockup',
            'Animation',
        ],
        reviewer: {
            member_id: 'dsds',
            username: 'Daymere',
            name: 'Daymere',
            profile_picture: '/img/icons/user-4.png',
        },
        associated_project: {
            id: '1',
            title: 'Landing Page Designs',
        },
        deadline: '2023-05-24T22:11:07.177Z',
        updatedAt: '2023-05-01T00:23:53.177Z',
    });

    const [state, setState] = useObjectState({
        projectLink: '',
        description: deserialize(''),
    });

    const contributors = [
        {
            member_id: '2',
            username: 'Daymere',
            name: 'Daymere',
            profile_picture: '/img/icons/user-1.png',
        },
        {
            member_id: '2',
            username: 'Daymere',
            name: 'Daymere',
            profile_picture: '/img/icons/user-2.png',
        },
        {
            member_id: '3',
            username: 'Daymere',
            name: 'Daymere',
            profile_picture: '/img/icons/user-3.png',
        },
        {
            member_id: '4',
            username: 'Daymere',
            name: 'Daymere',
            profile_picture: '/img/icons/user-4.png',
        },
        {
            member_id: '5',
            username: 'Daymere',
            name: 'Daymere',
            profile_picture: '/img/icons/user-5.png',
        },
    ];

    return (
        <Popup className={css.view}>
            <div className={css.head}>
                <h3 className={css.head_title}>{jobData.title}</h3>
                <CloseButton onClick={onClose} />
            </div>
            <p className={css.lastupdated}>
                <span>Posted</span>{' '}
                <strong>{dayjs(jobData.updatedAt).format('MMM DD, YYYY')}</strong>
            </p>
            <ProjectsMember
                className={css.reviewer}
                title="Reviewer"
                values={[jobData.reviewer]}
                size={44}
                onChange={() => {}}
                single
                disabled
            />

            <div className={css.view_item}>
                <div className={css.view_row} data-size="205">
                    <div className={css.view_col}>
                        <h4 className={css.view_subtitle}>Associated Project</h4>
                        <p className={css.project}>{jobData.associated_project.title}</p>
                    </div>
                    <div className={css.view_col}>
                        <h4 className={css.view_subtitle}>DAO</h4>
                        <div className={css.dao}>
                            <div className={css.dao_image}>
                                <img
                                    src="/img/erudite-dao.png"
                                    alt="erudite"
                                    className="img-cover"
                                />
                            </div>
                            <p className={css.dao_name}>Erudite DAO</p>
                        </div>
                    </div>
                </div>
            </div>

            {!isApply && (
                <>
                    <div className={css.view_item}>
                        <h4 className={css.view_subtitle}>Description</h4>
                        <Editor
                            className={css.editor}
                            classNameEditor={css.editor_field}
                            value={jobData.description}
                            readOnly
                        />
                    </div>

                    <div className={css.view_item}>
                        <JobsSkills values={jobData.skills} onChange={() => {}} readOnly />
                    </div>

                    {type === 'bounty' && (
                        <div className={css.view_item}>
                            <p className={css.deadline}>
                                <span>Due Deadline</span>{' '}
                                <strong>{dayjs(jobData.deadline).format('MMM DD, YYYY')}</strong>
                            </p>
                        </div>
                    )}
                </>
            )}

            {isApply && (
                <>
                    {type === 'bounty' && (
                        <div className={css.view_item}>
                            <h4 className={css.view_subtitle}>Link to the Project</h4>
                            <Input
                                value={state.projectLink}
                                className={css.project_link}
                                onChange={(ev) => setState({ projectLink: ev.target.value })}
                                placeholder="https://rachitxdesign.eth"
                            />
                        </div>
                    )}

                    <div className={css.view_item}>
                        <h4 className={css.view_subtitle}>
                            {type === 'task' ? 'Anything you’d like to mention:' : 'Description'}
                        </h4>
                        <Editor
                            value={state.description}
                            onChange={(description) => setState({ description })}
                            className={css.description}
                            placeholder="Enter your text"
                        />
                    </div>
                </>
            )}

            <div className={css.foot}>
                {!isApply && (
                    <PayoutTotal
                        title={
                            type === 'task' ? 'Total Expected Payout' : 'Bounty Winners and Payout'
                        }
                        data={{
                            USDT: 1000,
                        }}
                    />
                )}

                <div className={css.foot_row}>
                    <ProjectsMember
                        values={contributors}
                        onChange={() => {}}
                        size={44}
                        maxShow={4}
                        disabled
                    />
                    <p className={css.foot_label}>have submitted the bounty</p>
                    {!isApply ? (
                        <Button
                            className={css.foot_applyBtn}
                            onClick={setIsApply.bind(null, true)}
                            color="green"
                        >
                            <span>Apply</span>
                        </Button>
                    ) : (
                        <Button className={css.foot_applyBtn} onClick={() => {}} color="green">
                            <span>Submit</span>
                        </Button>
                    )}
                </div>
            </div>
        </Popup>
    );
};
