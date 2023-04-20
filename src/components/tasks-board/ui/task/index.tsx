import { TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import MultiSelect from 'components/multi-select';
import { useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import React from 'react';
import ProjectProgress from 'ui/project-progress';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import css from './task.module.scss';

interface TaskProps {
    data: TaskResponse;
    fields: ("department" | "person")[];
}

export const Task: React.FC<TaskProps> = ({ data, fields }) => {
    const { subtaskState, detailState, assigneesState } = useSubtaskState();

    const handleOpen = (ev: React.MouseEvent<HTMLDivElement>) => {
        let target = ev.target as HTMLDivElement;
        if(target.closest("button")) return;
        detailState.open(data);
    }

    return (
        <div className={css.card} onClick={handleOpen}>
            {fields.includes("department") && (
                <MultiSelect 
                    className={css.card_departments}
                    classNameItem={css.card_departments_item}
                    data={[]}
                    onChange={() => {}}
                    disabled
                />
            )}
            <h3 className={css.card_title}>{data.title}</h3>
            {fields.includes("person") && (
                <div className={css.card_person}>
                    <div className={css.card_person_img}>
                        <img 
                            src={data.created_by_member?.profile_picture || "/img/icons/user-4.png"} 
                            className="img-cover" 
                            alt="user" 
                        />
                    </div>
                    <p className={css.card_person_name}>{data.created_by_member?.name || "Unknown"}</p>
                </div>
            )}
            <div className={css.card_controls}>
                <button 
                    className={css.card_subtaskBtn} 
                    onClick={subtaskState.open}
                >
                    <ProjectProgress 
                        done={0} 
                        total={4} 
                        className={css.card_progress} 
                    />
                    <span>Sub-Task</span>
                </button>
                <button 
                    className={css.card_chatBtn}
                    onClick={assigneesState.open}
                >
                    <CommentsIcon />
                    <span>Chat</span>
                </button>
            </div>
        </div>
    );
}