import React, { useState } from 'react';
import { ProjectsMember } from '../projects-member';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { Descendant } from 'slate';
import { useObjectState } from 'hooks/use-object-state';
import Popup from 'components/@popups/components/Popup/Popup';
import { Editor, deserialize } from 'components/editor';
import MultiSelect from 'components/multi-select';
import CloseButton from 'ui/@buttons/Close/Close';
import Input from 'ui/@form/Input/Input';
import DatePicker from 'ui/@form/date-picker/date-picker';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import PenIcon from 'ui/SVG/PenIcon';
import ProjectProgress from 'ui/project-progress';
import { IMember } from 'utils/types/User';
import { ProjectsComments, ProjectsFiles, ProjectsSubtasks } from './components';
import { ISubtask, ITemporaryComment } from './types';
import css from './projects-task-cr.module.scss';

interface ProjectsTaskCrProps {
    canEdit?: boolean;
    data?: Omit<Inputs, 'description' | 'deadline'> & {
        description: string;
        deadline: string | null;
    };
}

interface Inputs {
    title: string;
    column: string;
    departments: {
        value: string | number;
        label: string;
    }[];
    deadline: Dayjs | null;
    reviewer: IMember | null;
    contributors: IMember[];
    description: Descendant[];
    subtasks: ISubtask[];
    files: File[];
    comments: ITemporaryComment[];
}

type TaskTabs = 'subtasks' | 'files' | 'comments';

const tabs = ['subtasks', 'files', 'comments'] as const;

export const ProjectsTaskCr: React.FC<ProjectsTaskCrProps> = ({ canEdit = false, data }) => {
    const [editMode, setEditMode] = useState(false);
    const [activeTab, setActiveTab] = useState<TaskTabs>('subtasks');
    const [state, setState] = useObjectState<Inputs>({
        title: data?.title || '',
        column: data?.column || 'Backlog',
        departments: data?.departments || [],
        deadline: data?.deadline ? dayjs(data.deadline) : null,
        reviewer: data?.reviewer || null,
        contributors: data?.contributors || [],
        description: deserialize(data?.description || ''),
        subtasks: data?.subtasks || [],
        files: data?.files || [],
        comments: data?.comments || [],
    });

    return (
        <Popup className={css.creator}>
            <form onSubmit={(ev) => ev.preventDefault()} className={css.creator_form}>
                <header className={css.creator_header}>
                    {editMode && (
                        <Input
                            className={css.creator_header_input}
                            value={state.title}
                            onChange={(ev) => setState({ title: ev.target.value })}
                            placeholder="Type title..."
                        />
                    )}
                    {!editMode && <h3 className={css.creator_header_title}>{state.title}</h3>}
                    <div className={css.creator_header_controls}>
                        {!editMode && canEdit && (
                            <button
                                className={css.creator_header_editBtn}
                                onClick={() => setEditMode(true)}
                                type="button"
                            >
                                <PenIcon />
                            </button>
                        )}
                        <CloseButton className={css.creator_header_closeBtn} onClick={() => {}} />
                    </div>
                </header>

                <p className={css.creator_lastupdate}>
                    <span>Last Updated</span>{' '}
                    <span data-white>{dayjs('2023-04-12T12:47:47.958Z').fromNow()}</span>
                </p>

                <MultiSelect
                    data={state.departments}
                    onChange={(departments) => setState({ departments })}
                    className={css.creator_departments}
                    classNameItem={css.creator_departments_item}
                    classNameAdd={css.creator_departments_add}
                    maxOptions={3}
                    addLabel="Add Department"
                    offerHints={['UX Design', 'Design', 'Product Design', 'Development']}
                    disabled={!editMode}
                    voidLabel={
                        <p className={css.creator_departments_void}>
                            <span>In</span> <span data-column>{state.column}</span> <span>for</span>
                        </p>
                    }
                />

                <div className={css.creator_deadline}>
                    <h3 className={css.creator_deadline_title}>
                        <CalendarIcon />
                        <span>Deadline</span>
                    </h3>
                    {editMode && (
                        <DatePicker
                            className={css.creator_deadline_picker}
                            value={state.deadline}
                            onChange={(deadline) => deadline && setState({ deadline })}
                        />
                    )}
                    {!editMode && (
                        <p className={css.creator_deadline_date}>
                            {dayjs(state.deadline).format('ddd, DD MMM,YYYY')}
                        </p>
                    )}
                </div>

                <div className={css.creator_members}>
                    <div className={css.creator_members_col}>
                        <ProjectsMember
                            title="Reviewer"
                            values={state.reviewer ? [state.reviewer] : []}
                            onChange={([reviewer]) => setState({ reviewer: reviewer || null })}
                            single
                            closeOnClick
                            disabled={!editMode}
                        />
                    </div>
                    <div className={css.creator_members_col}>
                        <ProjectsMember
                            values={state.contributors}
                            onChange={(contributors) => setState({ contributors })}
                            disabled={!editMode}
                            title="Contributors"
                        />
                    </div>
                </div>

                <div className={css.creator_description}>
                    <h3 className={css.creator_description_title}>Description</h3>
                    <Editor
                        className={clsx(
                            css.creator_description_editor,
                            !editMode && css.creator_description_editorReadOnly
                        )}
                        classNameEditor={css.creator_description_editor_field}
                        value={state.description}
                        onChange={(description) => setState({ description })}
                        readOnly={!editMode}
                        placeholder="Description"
                    />
                </div>

                <div className={css.creator_tabs}>
                    {tabs.map((tab) => (
                        <button
                            className={clsx(
                                css.creator_tabs_item,
                                activeTab === tab && css.creator_tabs_itemActive
                            )}
                            onClick={setActiveTab.bind(null, tab)}
                        >
                            {tab === 'subtasks' && (
                                <>
                                    <span className={css.creator_tabs_name}>Sub Task</span>
                                    <ProjectProgress
                                        className={css.creator_tabs_progress}
                                        done={0}
                                        total={state.subtasks.length}
                                    />
                                </>
                            )}
                            {tab === 'files' && (
                                <span className={css.creator_tabs_name}>Files</span>
                            )}
                            {tab === 'comments' && (
                                <>
                                    <span className={css.creator_tabs_name}>Сomments</span>
                                    <strong className={css.creator_tabs_count}>
                                        {state.comments.length}
                                    </strong>
                                </>
                            )}
                        </button>
                    ))}
                </div>

                <div className={css.creator_content}>
                    {activeTab === 'subtasks' && (
                        <ProjectsSubtasks
                            column={state.column}
                            values={state.subtasks}
                            onChange={(subtasks) => setState({ subtasks })}
                        />
                    )}
                    {activeTab === 'files' && (
                        <ProjectsFiles
                            files={state.files}
                            onChange={(files) => setState({ files })}
                        />
                    )}
                    {activeTab === 'comments' && (
                        <ProjectsComments
                            comments={state.comments}
                            onChange={(comments) => setState({ comments })}
                        />
                    )}
                </div>
            </form>
        </Popup>
    );
};
