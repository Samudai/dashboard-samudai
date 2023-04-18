import React, { useState } from 'react';
import { RequiredFields } from '../../lib';
import { ProjectsMember } from '../projects-member';
import dayjs from 'dayjs';
import Popup from 'components/@popups/components/Popup/Popup';
import { useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import CloseButton from 'ui/@buttons/Close/Close';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import PenIcon from 'ui/SVG/PenIcon';
import css from './projects-subtasks-details.module.scss';
import Button from 'ui/@buttons/Button/Button';

interface ProjectsSubtasksDetailsProps {
    data: RequiredFields & { title: string };
}

export const ProjectsSubtasksDetails: React.FC<ProjectsSubtasksDetailsProps> = ({ data }) => {
    const [editMode, setEditMode] = useState(false);
    const { subtaskDetailState } = useSubtaskState();

    return (
        <Popup className={css.subtask}>
            <div className={css.subtask_header}>
                <button className={css.subtask_header_closeBtn} onClick={subtaskDetailState.close}>
                    <ArrowLeftIcon />
                    <span>Back</span>
                </button>

                <h4 className={css.subtask_header_title}>Subtask</h4>

                <div className={css.subtask_header_controls}>
                    <button
                        className={css.subtask_header_editBtn}
                        onClick={setEditMode.bind(null, true)}
                    >
                        <PenIcon />
                    </button>
                    <CloseButton
                        className={css.subtask_header_crossBtn}
                        onClick={subtaskDetailState.close}
                    />
                </div>
            </div>
            <div className={css.subtask_body}>
                <h3 className={css.subtask_title}>{data.title}</h3>
                <p className={css.subtask_lastupdate}>
                    <span>Last Updated</span>{' '}
                    <span data-white>{dayjs().subtract(8, 'h').fromNow()}</span>
                </p>
                <p className={css.subtask_deadline}>
                    <CalendarIcon />
                    <span>Deadline</span>
                    <span data-white>{dayjs().subtract(8, 'h').format('ddd, DD MMM,YYYY')}</span>
                </p>
                <div className={css.creator_members}>
                    <div className={css.creator_members_col}>
                        <ProjectsMember
                            title="Reviewer"
                            values={[
                                {
                                    member_id: 'dsadas',
                                    username: 'dasdas',
                                    name: 'dasdas',
                                    profile_picture: '/img/icons/user-4.png',
                                },
                            ]}
                            onChange={() => {}}
                            single
                            closeOnClick
                            disabled={!editMode}
                        />
                    </div>
                    <div className={css.creator_members_col}>
                        <ProjectsMember
                            title="Contributors"
                            values={[
                                {
                                    member_id: 'dsadas',
                                    username: 'dasdas',
                                    name: 'dasdas',
                                    profile_picture: '/img/icons/user-4.png',
                                },
                                {
                                    member_id: 'dsadas',
                                    username: 'dasdas',
                                    name: 'dasdas',
                                    profile_picture: '/img/icons/user-3.png',
                                },
                                {
                                    member_id: 'dsadas',
                                    username: 'dasdas',
                                    name: 'dasdas',
                                    profile_picture: '/img/icons/user-2.png',
                                },
                            ]}
                            onChange={() => {}}
                            single
                            closeOnClick
                            disabled={!editMode}
                        />
                    </div>
                </div>
                <div className={css.subtask_description}>
                    <h4 className={css.subtask_description_title}>Description</h4>
                    <p className={css.subtask_description_editor}>
                        I live in any area that drives experience — whether it’s initial
                        exploration, critically refining user flows and functionality, or polishing
                        the visuals. I help businesses develop their product and iterate quickly to
                        deliver meaningful, successful results.
                    </p>
                </div>

                {editMode && (
                    <div className={css.creator_controls}>
                        <Button className={css.creator_submitBtn} color="green">
                            <span>Save</span>
                        </Button>
                    </div>
                )}
            </div>
        </Popup>
    );
};
