import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ProjectsMember } from '../projects-member';
import {
    AccessEnums,
    GithubPR,
    ProjectColumn,
    ProjectResponse,
    TaskResponse,
} from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import dayjs, { Dayjs } from 'dayjs';
import { Descendant } from 'slate';
import { selectAccessList } from 'store/features/common/slice';
import { useLazyGetTaskDetailsQuery } from 'store/services/projects/tasks';
import { useGetPRsMutation, useTaskUpdateMutation } from 'store/services/projects/totalProjects';
import { useObjectState } from 'hooks/use-object-state';
import { useTypedSelector } from 'hooks/useStore';
import Popup from 'components/@popups/components/Popup/Popup';
import { Editor, deserialize, serialize } from 'components/editor';
import MultiSelect from 'components/multi-select';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import Input from 'ui/@form/Input/Input';
import DatePicker from 'ui/@form/date-picker/date-picker';
import CalendarIcon from 'ui/SVG/CalendarIcon';
import PenIcon from 'ui/SVG/PenIcon';
import ProjectProgress from 'ui/project-progress';
import { toast } from 'utils/toast';
import { IMember } from 'utils/types/User';
import { getMemberId } from 'utils/utils';
import { ProjectsComments, ProjectsFiles, ProjectsSubtasks } from './components';
import { ISubtask, ITemporaryComment } from './types';
import css from './projects-task-details.module.scss';

interface ProjectsTaskDetailsProps {
    data?: TaskResponse;
    column: ProjectColumn;
    project: ProjectResponse;
}

interface Inputs {
    title: string;
    departments: {
        value: string | number;
        label: string;
    }[];
    deadline: Dayjs | null;
    reviewer: IMember | null;
    contributors: IMember[];
    description: Descendant[];
    subtasks: ISubtask[];
    comments: ITemporaryComment[];
}

type TaskTabs = 'subtasks' | 'files' | 'comments';

const tabs = ['subtasks', 'files', 'comments'] as const;

export const ProjectsTaskDetails: React.FC<ProjectsTaskDetailsProps> = ({ data, column, project }) => {
    const { daoid } = useParams<{ daoid: string }>();
    const daoAccess = useTypedSelector(selectAccessList)?.[daoid!];
    const [activeTab, setActiveTab] = useState<TaskTabs>('subtasks');
    const [taskData, setTaskData] = useState<TaskResponse>(data!);
    const [getDetails] = useLazyGetTaskDetailsQuery();
    const [editMode, setEditMode] = useState(false);
    const [state, setState] = useObjectState<Inputs>({
        title: data?.title || '',
        departments: [],
        deadline: data?.deadline ? dayjs(data.deadline) : null,
        reviewer: null,
        contributors: [],
        description: deserialize(data?.description || ''),
        subtasks: [],
        comments: [],
    });
    const [updateTask] = useTaskUpdateMutation();
    const [getPrs] = useGetPRsMutation();
    const [selectedPr, setSelectedPr] = useState<any>({});
    const [prs, setPrs] = useState<any[]>([]);

    const fun = async () => {
        try {
            const res = await getPrs({
                dao_id: daoid!,
                github_repos: !!project?.github_repos ? project?.github_repos : [],
            }).unwrap();

            setPrs(res?.data?.pull_requests || []);

            setSelectedPr(
                res?.data.pull_requests.filter((pr: any) => pr.id === taskData?.github_pr?.id)[0]
            );
        } catch (err) {
            console.log(err);
        } 
    };

    const fetchDetails = async () => {
        localStorage.setItem('_taskid', data?.task_id!);
        localStorage.setItem('_projectid', data?.project_id!);

        getDetails(data?.task_id!)
            .unwrap()
            .then((res) => {
                if (!res?.data?.vc_claim?.includes(getMemberId())) {
                    if (res?.data?.assignee_member?.includes(getMemberId())) {
                        // setShowClaim(true);
                    }
                }
                setTaskData({
                    ...taskData,
                    assignees: res?.data?.assignees || [],
                    payout: res?.data?.payout || [],
                    comments: res?.data?.comments || [],
                    subtasks: res?.data?.subtasks || [],
                    files: res?.data?.files || [],
                    github_pr: res?.data?.github_pr || ({} as GithubPR),
                });
            })
            .finally(() => {
                localStorage.removeItem('_taskid');
                localStorage.removeItem('_projectid');
            });
    };

    const onSave = () => {
        const payload = {
            task: {
                task_id: taskData?.task_id!,
                created_by: taskData?.created_by!,
                position: taskData?.position!,
                poc_member_id: taskData?.poc_member_id!,
                github_issue: taskData?.github_issue!,
                tags: taskData?.tags!,
                assignee_member: taskData?.assignee_member!,
                assignee_clan: taskData?.assignee_clan!,
                feedback: taskData?.feedback!,
                notion_page: taskData?.notion_page!,
                title: state.title,
                description: serialize(state.description),
                updated_by: getMemberId(),
                deadline: state.deadline?.toISOString()!,
                notion_property: '',
                github_pr: {
                    id: selectedPr.id,
                    html_url: selectedPr.html_url,
                    state: selectedPr.state,
                    title: selectedPr.title,
                },
            },
        };

        localStorage.setItem('_taskid', data?.task_id!);
        localStorage.setItem('_projectid', data?.project_id!);

        updateTask(payload)
            .then(() => {
                setEditMode(false);
            })
            .catch((err) => {
                toast('Failure', 5000, 'Something went wrong', err?.data?.message)();
            })
            .finally(() => {
                localStorage.removeItem('_taskid');
                localStorage.removeItem('_projectid');
            });
    };

    const hasAccess = useMemo(
        () =>
            daoAccess === AccessEnums.AccessType.MANAGE_DAO ||
            daoAccess === AccessEnums.AccessType.MANAGE_PROJECT,
        [daoid]
    );

    useEffect(() => {
        fetchDetails();
    }, [data?.task_id]);

    useEffect(() => {
        fun();
    }, []);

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
                        {!editMode && hasAccess && (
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
                    <span data-white>{dayjs(taskData.updated_at).fromNow()}</span>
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
                            <span>In</span> <span data-column>{column.name}</span> <span>for</span>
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
                            {state.deadline
                                ? dayjs(state.deadline).format('ddd, DD MMM,YYYY')
                                : 'No deadline'}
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
                            values={taskData.assignees || []}
                            onChange={(contributors) => {}}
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
                                        {taskData?.comments?.length || 0}
                                    </strong>
                                </>
                            )}
                        </button>
                    ))}
                </div>

                <div className={css.creator_content}>
                    {activeTab === 'subtasks' && (
                        <ProjectsSubtasks
                            column={column.name}
                            values={state.subtasks}
                            onChange={(subtasks) => setState({ subtasks })}
                        />
                    )}
                    {activeTab === 'files' && (
                        <ProjectsFiles
                            taskId={taskData?.task_id!}
                            files={taskData?.files || []}
                            updateDetails={fetchDetails}
                        />
                    )}
                    {activeTab === 'comments' && (
                        <ProjectsComments
                            taskId={taskData?.task_id!}
                            comments={taskData?.comments || []}
                            updateDetails={fetchDetails}
                        />
                    )}
                </div>

                {editMode && (
                    <div className={css.creator_controls}>
                        <Button className={css.creator_submitBtn} onClick={onSave} color="green">
                            <span>Save</span>
                        </Button>
                    </div>
                )}
            </form>
        </Popup>
    );
};
