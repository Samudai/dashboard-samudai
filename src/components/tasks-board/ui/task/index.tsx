import React from 'react';
import { TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { ProjectOption } from 'components/@pages/projects/types';
import MultiSelect from 'components/multi-select';
import { useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import ProjectProgress from 'ui/project-progress';
import css from './task.module.scss';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import Members from 'ui/new-members';
import Sprite from 'components/sprite';

interface TaskProps {
    data: TaskResponse;
    shaking: ProjectOption;
    fields: ('department' | 'person')[];
    cancelShaking?: () => void;
}

export const Task: React.FC<TaskProps> = ({ data, fields, shaking, cancelShaking }) => {
    const { subtaskState, detailState, assigneesState, payoutState, postJobState } = useSubtaskState();

    const handleOpen = (ev: React.MouseEvent<HTMLDivElement>) => {
        let target = ev.target as HTMLDivElement;
        if (target.closest('button')) return;
        if (shaking === null) {
            detailState.open(data);
        }
        if(shaking === 'payout') {
            payoutState.open(data.task_id)
            cancelShaking?.()
        }   
        if(shaking === 'create-job') {
            postJobState.open(data);
            cancelShaking?.()
        }
    };

    return (
        <div className={clsx(css.card, shaking !== null && css.cardShaking)} onClick={handleOpen}>
            <div className={css.card_main}>
                <div className={css.card_left}>
                    {fields.includes('department') && (
                        <MultiSelect
                            className={css.card_departments}
                            classNameItem={css.card_departments_item}
                            data={[]}
                            onChange={() => {}}
                            disabled
                        />
                    )}
                    <h3 className={css.card_title}>{data.title}</h3>
                    {fields.includes('person') && (
                        <div className={css.card_person}>
                            {(data.assignees || []).length > 0 && (
                                <Members
                                    maxShow={4}
                                    members={data.assignees || []}
                                    size={30}
                                />
                            )}

                            {(data.assignees || []).length === 0 && (
                                <ProjectsMember 
                                    values={[]}
                                    size={30}
                                />
                            )}
                        </div>
                    )}
                </div>
                <div className={css.card_right}>
                    <button className={css.card_removeBtn}>
                        <Sprite 
                            url="/img/sprite.svg#cross-box"
                        />
                    </button>
                </div>
            </div>
            <div className={css.card_controls}>
                <button 
                    className={css.card_subtaskBtn} 
                    onClick={() => subtaskState.open(data)}
                >
                    <ProjectProgress 
                        done={data?.completed_subtask_count || 0} 
                        total={data.subtasks?.length || 0} 
                        className={css.card_progress} 
                    />
                    <span>Sub-Task</span>
                </button>
                <button className={css.card_chatBtn} onClick={() => assigneesState.open(data)}>
                    <CommentsIcon />
                    <span>Chat</span>
                </button>
            </div>
        </div>
    );
};
