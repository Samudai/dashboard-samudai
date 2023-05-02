import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import clsx from 'clsx';
import usePopup from 'hooks/usePopup';
import { groupByStatus } from 'components/@pages/projects/lib';
import { BoardGroupByEnum, ProjectOption } from 'components/@pages/projects/types';
import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Loader from 'components/Loader/Loader';
import ProjectAttachments from 'components/project/ProjectAttachments';
import { TasksBoard } from 'components/tasks-board';
import { useTasks } from 'components/tasks-board/lib/hooks';
import Button from 'ui/@buttons/Button/Button';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import SettingsIcon from 'ui/SVG/Settings';
import Head from 'ui/head';
import css from './projects-board.module.scss';
import ProjectSettings from 'components/project/ProjectSettings';
import TaskAddColumn from 'components/@popups/TaskAdd/TaskAddColumn';
import { useTypedDispatch } from 'hooks/useStore';
import { changeProjectid } from 'store/features/common/slice';
import { useUpdateProjectMutation } from 'store/services/projects/totalProjects';
import { getMemberId } from 'utils/utils';
import { IMember } from 'utils/types/User';
import { useClickOutside } from 'hooks/useClickOutside';
import { toast } from 'utils/toast';

const ProjectsBoard: React.FC = () => {
    const [groupBy, setGroupBy] = useState(BoardGroupByEnum.STATUS);
    const [optionActive, setOptionActive] = useState<ProjectOption>(null);
    const [reviewers, setReviewers] = useState<IMember[]>([]);
    const [newReviewers, setNewReviewers] = useState<IMember[]>([]);
    const { projectData, tasks, isLoading, updateTask, contributors } = useTasks();
    const attachmentsPopup = usePopup();
    const settingsPopup = usePopup();
    const columnModal = usePopup();
    const { daoid } = useParams();
    const dispatch = useTypedDispatch();
    const [updateProject] = useUpdateProjectMutation();
    const ref = useClickOutside<HTMLDivElement>(() => handleUpdateReviewer());

    useEffect(() => {
        if (projectData?.project.project_id) {
            dispatch(changeProjectid({ projectid: projectData?.project.project_id}));
        }
        if (projectData?.project?.contributor_list?.length) {
            setReviewers(projectData?.project?.contributor_list || []);
        }   
    }, [projectData]);

    if (isLoading || !projectData) return <Loader />;

    const handleOption = (option: ProjectOption) => {
        if(option === optionActive) setOptionActive(null)
        else setOptionActive(option)
    }

    const handleUpdateReviewer = () => {
        const payload = {
            project: {
                link_id: projectData.project.link_id,
                type: projectData.project.type,
                project_type: projectData.project.project_type,
                title: projectData.project.title,
                created_by: projectData.project.created_by,
                contributors: newReviewers.map(i => i.member_id),
                updated_by: getMemberId()
            }
        }

        updateProject(payload).unwrap()
            .then((res) => {
                toast('Success', 5000, 'Reviewers updated successfully', '')();
            })
            .catch((err) => {
                toast('Success', 5000, 'Failed to update reviewers', '')();
            });
    }

    return (
        <div className={css.board}>
            <Head
                classNameRoot={css.board_headComponent}
                breadcrumbs={[
                    { name: 'Workspace' },
                    { name: 'Projects', href: `/${daoid}/projects` },
                    {
                        name: projectData.project.title,
                        href: `/${daoid}/projects/${projectData.project.project_id}`,
                        disabled: true,
                    },
                    { name: 'Tasks' },
                ]}
            >
                <div className={css.board_head}>
                    <div className={css.board_head_up}>
                        <Head.Title title={projectData.project.title} />

                        <div className={css.board_head_panel}>
                            <h3 className={css.board_head_title}>Reviewer</h3>
                            <div ref={ref}>
                                <ProjectsMember
                                    className={css.board_head_reviewer}
                                    values={reviewers}
                                    size={36}
                                    onChange={(member) => setNewReviewers(member)}
                                    icon={<PersonAddIcon style={{ width: '55%', height: '55%' }} />}
                                />
                            </div>

                            <Button 
                                className={css.board_addColumnBtn} 
                                onClick={columnModal.open}
                                color="transparent"
                            >
                                <PlusIcon />
                                <span>New Column</span>
                            </Button>

                            <Button 
                                className={clsx(
                                    css.board_addNewJob,
                                    optionActive === 'create-job' && css.board_addNewJobActive
                                )} 
                                onClick={handleOption.bind(null, 'create-job')}
                                color="green"
                            >
                                <span>Post as Job</span>
                            </Button>

                            <Button 
                                className={clsx(
                                    css.board_payoutBtn,
                                    optionActive === 'payout' && css.board_payoutBtnActive
                                )} 
                                onClick={handleOption.bind(null, 'payout')}
                                color="orange"
                            >
                                <span>Payout</span>
                            </Button>

                            <button 
                                className={css.board_iconBtn} 
                                onClick={attachmentsPopup.open}
                            >
                                <AttachmentIcon />
                            </button>

                            <button 
                                className={css.board_iconBtn}
                                onClick={settingsPopup.open}
                            >
                                <SettingsIcon />
                            </button>
                        </div>
                    </div>
                    <div className={css.board_group}>
                        {Object.values(BoardGroupByEnum).map((group) => (
                            <button
                                className={clsx(
                                    css.board_group_btn,
                                    group === groupBy && css.board_group_btnActive
                                )}
                                onClick={() => setGroupBy(group)}
                                key={group}
                            >
                                <span>{group}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </Head>
            <div className={css.board_tasks}>
                <div className="container">
                    {projectData?.project && (
                        <TasksBoard
                            groupBy={groupBy}
                            items={tasks}
                            columns={projectData.project.columns || []}
                            project={projectData.project}
                            option={optionActive}
                            onChangeOption={handleOption}
                            onUpdate={updateTask}
                        />
                    )}
                </div>
            </div>
            {projectData?.project && (
                <>
                    <PopupBox
                        active={attachmentsPopup.active}
                        onClose={attachmentsPopup.close}
                        children={
                            <ProjectAttachments
                                onClose={attachmentsPopup.close}
                                project={projectData.project}
                            />
                        }
                    />
                    <PopupBox
                        active={settingsPopup.active}
                        onClose={settingsPopup.close}
                        children={
                            <ProjectSettings
                                onClose={settingsPopup.close}
                                project={projectData.project}
                                members={contributors || []}
                            />
                        }
                    />
                    <PopupBox 
                        active={columnModal.active} 
                        onClose={columnModal.close}
                    >
                        <TaskAddColumn
                            close={columnModal.close}
                            columns={projectData.project.columns || []}
                            status={groupByStatus(projectData.project.columns || [], tasks)[0]?.data || []}
                            id={projectData.project.project_id!}
                        />
                    </PopupBox>
                </>
            )}
        </div>
    );
};

export default ProjectsBoard;
