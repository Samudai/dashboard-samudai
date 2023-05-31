import { useEffect, useState } from 'react';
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
import { ProjectColumn, SubTask, SubTaskResponse, TaskResponse } from '@samudai_xyz/gateway-consumer-types';
import { getMemberId } from 'utils/utils';
import { useParams } from 'react-router-dom';
import { useSubTasks } from 'components/tasks-board/lib/hooks/use-subTasks';
import { useUpdateSubTaskMutation } from 'store/services/projects/totalProjects';
import { toast } from 'utils/toast';
import { createSubTaskRequest } from 'store/services/projects/model';

interface ProjectsSubtasksProps {
    columns: ProjectColumn[];
    values: SubTask[];
    taskData: TaskResponse;
    onChange: (subtasks: SubTask[]) => void;
    access?: boolean;
}

interface ISubtaskCreation {
    title: string;
}

export const ProjectsSubtasks: React.FC<ProjectsSubtasksProps> = ({
    values, onChange, columns, taskData, access
}) => {
    const [state, setState] = useObjectState<ISubtaskCreation>({
        title: '',
    });
    const [isCreation, setIsCreation] = useState(false);
    const [ subTasks, setSubTasks ] = useState<SubTaskResponse[]>(values)
    
    const member_id = getMemberId();
    const { createSubTask, subTasks: newSubTasks } = useSubTasks(taskData.task_id!);
    const [updateSubTask] = useUpdateSubTaskMutation()

    const onClear = () => {
        setState({ title: '' });
        setIsCreation(false);
    }

    const onSubmit = () => {
        const currSubTasks = subTasks.filter(subtask => subtask.col === columns[0].column_id)
                                .sort((subtask1, subtask2) => subtask1.position - subtask2.position);
                   
        const payload: createSubTaskRequest = {
            subtask: {
                    project_id: taskData.project_id!,
                    task_id: taskData.task_id!,
                    title: state.title,
                    created_by: member_id as string,
                    poc_member_id: member_id as string,
                    col: columns[0].column_id,
                    position: currSubTasks.length ? currSubTasks[currSubTasks.length - 1].position + 65536 : 65536,
            },
		};

        if(!!state.title.trim()) {
            createSubTask(payload);
            onChange([ ...subTasks, payload.subtask]);
            setSubTasks([ ...subTasks, payload.subtask]);
            onClear();
        }
    }
    
    const onMember = (index: number, members: IMember[]) => {
        const newMembers = members.map((member) => ({
            member_id: member.member_id,
            username: member.username,
            name: member.name,
            profile_picture: member.profile_picture || '',
        }))
        const newSubtasks = subTasks.map(
            (member, id) => id === index ? { ...member, assignees: newMembers } : { ...member, assignees: []}
        );

        const payload = {
            subtask: {
                ...newSubTasks[index],
                assignee_member: members.map(m => m.member_id),
                payout: undefined,
            }
        }

        updateSubTask(payload)
            .unwrap()
            .then(() => {
                setSubTasks(newSubtasks);
                onChange(newSubtasks);
                toast('Success', 3000, 'Contributor added successfully', '')();
            })
            .catch(() => {
                toast('Success', 3000, 'Failed to add contributor', '')();
            })
    }

    useEffect(() => {
        if (newSubTasks.length) {
            setSubTasks(newSubTasks);
        }
    }, [newSubTasks])

    console.log(subTasks, columns)

    return (
        <div className={css.subtasks}>
            <ul className={css.subtasks_list}>
                {subTasks.map((subtask, idx) => (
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
                                values={subtask.assignees || []}
                                onChange={(members) => onMember(idx, members)}
                                closeOnClick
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
