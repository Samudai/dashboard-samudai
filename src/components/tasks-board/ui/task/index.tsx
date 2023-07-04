import React from 'react';
import { TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { ProjectOption } from 'components/@pages/projects/types';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import MultiSelect from 'components/multi-select';
import Sprite from 'components/sprite';
import { useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import Members from 'ui/new-members';
import ProjectProgress from 'ui/project-progress';
import css from './task.module.scss';
import { useTypedSelector } from 'hooks/useStore';
import { selectAccessList } from 'store/features/common/slice';

interface TaskProps {
    data: TaskResponse;
    shaking: ProjectOption;
    fields: ('department' | 'person')[];
    cancelShaking?: () => void;
    deleteTask?: (task_id: string) => void;
}

export const Task: React.FC<TaskProps> = ({ data, fields, shaking, deleteTask, cancelShaking }) => {
    const { subtaskState, detailState, assigneesState, payoutState, postJobState } =
        useSubtaskState();

    const handleOpen = (ev: React.MouseEvent<HTMLDivElement>) => {
        let target = ev.target as HTMLDivElement;
        if (target.closest('button')) return;
        if (shaking === null) {
            detailState.open(data);
        }
        if (shaking === 'payout') {
            payoutState.open(data.task_id);
            cancelShaking?.();
        }
        if (shaking === 'create-job') {
            postJobState.open(data);
            cancelShaking?.();
        }
    };

    return (
        <div
            className={clsx(css.card, shaking !== null && css.cardShaking)}
            onClick={handleOpen}
            data-analytics-click="project_task_card"
        >
            <div className={css.card_main}>
                <div className={css.card_left}>
                    <div className={css.card_head}>
                        <div className={css.card_grow}>
                            {!!fields.includes('department') && !!data.tags && (
                                <MultiSelect
                                    className={css.card_departments}
                                    classNameItem={css.card_departments_item}
                                    data={data.tags?.map(i => ({value: i, label: i})) || []}
                                    onChange={() => {}}
                                    maxShow={1}
                                    disabled
                                />
                            )}
                            <h3 className={css.card_title}>{data.title}</h3>
                        </div>
                    </div>
                    {fields.includes('person') && (
                        <div className={css.card_person}>
                            {(data.assignees || []).length > 0 && (
                                <Members maxShow={4} members={data.assignees || []} size={30} />
                            )}

                            {(data.assignees || []).length === 0 && (
                                <ProjectsMember values={[]} size={30} disabled />
                            )}
                        </div>
                    )}
                </div>
                {deleteTask && (
                    <div className={css.card_right}>
                        <button className={css.card_removeBtn} onClick={() => deleteTask(data.task_id!)}>
                            <Sprite 
                                url="/img/sprite.svg#cross-box"
                            />
                        </button>
                    </div>
                )}
            </div>
            <div className={css.card_controls}>
                <button
                    className={css.card_subtaskBtn}
                    onClick={() => subtaskState.open(data)}
                    data-analytics-click="project_task_subtask_button"
                >
                    <ProjectProgress
                        done={data?.completed_subtask_count || 0}
                        total={data.subtasks?.length || 0}
                        className={css.card_progress}
                    />
                    <span>Sub-Task</span>
                </button>
                <button
                    className={css.card_chatBtn}
                    onClick={() => assigneesState.open(data)}
                    data-analytics-click="project_task_chat_button"
                >
                    <CommentsIcon />
                    <span>Chat</span>
                </button>
            </div>
        </div>
    );
};
