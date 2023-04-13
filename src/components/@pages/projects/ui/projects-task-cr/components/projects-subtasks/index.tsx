import { useState } from 'react';
import React from 'react';
import { ISubtask } from '../../types';
import { useObjectState } from 'hooks/use-object-state';
import PlusIcon from 'ui/SVG/PlusIcon';
import css from './projects-subtasks.module.scss';
import Input from 'ui/@form/Input/Input';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import { ProjectsMember } from '../../../projects-member';
import { IMember } from 'utils/types/User';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';

interface ProjectsSubtasksProps {
    column: string;
    values: ISubtask[];
    onChange: (subtasks: ISubtask[]) => void;
}

interface ISubtaskCreation {
    title: string;
}

export const ProjectsSubtasks: React.FC<ProjectsSubtasksProps> = ({ values, onChange, column }) => {
    const [state, setState] = useObjectState<ISubtaskCreation>({
        title: '',
    });
    const [isCreation, setIsCreation] = useState(false);

    const onClear = () => {
        setState({ title: '' });
        setIsCreation(false);
    }

    const onSubmit = () => {
        if(!!state.title.trim()) {
            onChange([ ...values, { ...state, members: [
                { 
                    member_id: 'dsd',
                    username: 'dasdasda',
                    name: 'dasdasd',
                    profile_picture: null
                },{ 
                    member_id: 'dsd',
                    username: 'dasdasda',
                    name: 'dasdasd',
                    profile_picture: null
                },{ 
                    member_id: 'dsd',
                    username: 'dasdasda',
                    name: 'dasdasd',
                    profile_picture: null
                },
            ] } ]);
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
                            <p className={css.subtasks_item_column}>{column}</p>
                        </div>

                        <div className={css.subtasks_col_3}>
                            <ProjectsMember 
                                size={24}
                                edgeSide="right"
                                icon={<PersonAddIcon style={{ width: '55%', height: '55%' }} />}
                                className={css.subtasks_item_members}
                                values={subtask.members}
                                onChange={(members) => onMember(idx, members)}
                            />
                        </div>
                    </li>
                ))}
                <li className={css.subtasks_item}>
                    {!isCreation && (
                        <button
                            className={css.subtasks_addBtn}
                            onClick={setIsCreation.bind(null, true)}
                        >
                            <PlusIcon />
                            <span>Add a Subask</span>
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

                            <SettingsDropdown
                                className={css.subtasks_settingsBtn}
                            >
                                <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                                <SettingsDropdown.Item>Option 2</SettingsDropdown.Item>
                                <SettingsDropdown.Item>Option 3</SettingsDropdown.Item>
                            </SettingsDropdown>
                        </div>
                    )}
                </li>
            </ul>
        </div>
    );
};
