import { useState } from 'react';
import React from 'react';
import { useObjectState } from 'hooks/use-object-state';
import PlusIcon from 'ui/SVG/PlusIcon';
import css from './projects-subtasks.module.scss';
import Input from 'ui/@form/Input/Input';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import { ProjectsMember } from '../../../projects-member';
import { IMember } from 'utils/types/User';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import { ProjectColumn, SubTask } from '@samudai_xyz/gateway-consumer-types';
import { getMemberId } from 'utils/utils';
import { useParams } from 'react-router-dom';
import { useSubTasks } from 'components/tasks-board/lib/hooks/use-subTasks';

interface ProjectsSubtasksProps {
    columns: ProjectColumn[];
    values: SubTask[];
    taskId: string;
    onChange: (subtasks: SubTask[]) => void;
    access?: boolean;
}

interface ISubtaskCreation {
    title: string;
}

export const ProjectsSubtasks: React.FC<ProjectsSubtasksProps> = ({
    values, onChange, columns, taskId, access
}) => {
    const [state, setState] = useObjectState<ISubtaskCreation>({
        title: '',
    });
    const [isCreation, setIsCreation] = useState(false);
    
    const member_id = getMemberId();
    const { projectId } = useParams();
    const { createSubTask } = useSubTasks(taskId);

    const onClear = () => {
        setState({ title: '' });
        setIsCreation(false);
    }

    const onSubmit = () => {
        const currSubTasks = values.filter(subtask => subtask.col === columns[0].column_id)
                                .sort((subtask1, subtask2) => subtask1.position - subtask2.position);
                                
        if(!!state.title.trim()) {
            createSubTask(
                {
                    columnId: columns[0].column_id,
                    title: state.title,
                    taskId,
                    position: currSubTasks.length ? currSubTasks[-1].position + 65536 : 65536,
                }
            );
            onChange([ ...values, {
                project_id: projectId!,
                task_id: taskId,
                title: state.title,
                created_by: member_id as string,
                poc_member_id: member_id as string,
                col: columns[0].column_id,
                position: currSubTasks.length ? currSubTasks[-1].position + 65536 : 65536,
            } ]);
            onClear();
        }
    }
    
    const onMember = (taskId: number, members: IMember[]) => {
        onChange(
            values.map(
                (member, id) => id === taskId ? { ...member, members } : member
            )
        )
    }

    return (
        <div className={css.subtasks}>
            <ul className={css.subtasks_list}>
                {values.map((subtask, idx) => (
                    <li className={css.subtasks_item} key={subtask.title}>
                        <div className={css.subtasks_col_1}>
                            <h3 className={css.subtasks_item_title}>{subtask.title}</h3>
                        </div>

                        <div className={css.subtasks_col_2}>
                            <p className={css.subtasks_item_column}>
                                {columns.find(col => col.column_id === subtask.col)?.name}
                            </p>
                        </div>

                        <div className={css.subtasks_col_3}>
                            <ProjectsMember 
                                size={24}
                                edgeSide="right"
                                icon={<PersonAddIcon style={{ width: '55%', height: '55%' }} />}
                                className={css.subtasks_item_members}
                                values={[]}
                                onChange={(members) => onMember(idx, members)}
                            />
                        </div>
                    </li>
                ))}
                {access && (
                    <li className={css.subtasks_item}>
                        {!isCreation && (
                            <button
                                className={css.subtasks_addBtn}
                                onClick={setIsCreation.bind(null, true)}
                            >
                                <PlusIcon />
                                <span>Add a Subtask</span>
                            </button>
                        )}
                        {isCreation && (
                            <div className={css.subtasks_creation}>
                                <Input 
                                    value={state.title}
                                    onChange={ev => setState({ title: ev.target.value })}
                                    className={css.subtasks_titleinput}
                                    placeholder='Enter a title for this card...'
                                />

                                <Button 
                                    className={css.subtasks_submitBtn} 
                                    onClick={onSubmit}
                                    color="orange" 
                                >
                                    <span>Add card</span>
                                </Button>

                                <CloseButton 
                                    className={css.subtasks_cancelBtn}
                                    onClick={onClear}
                                />
                            </div>
                        )}
                    </li>
                )}
            </ul>
        </div>
    );
};
