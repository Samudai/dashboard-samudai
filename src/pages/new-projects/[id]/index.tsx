import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import Button from 'ui/@buttons/Button/Button';
import Head from 'ui/head';
import PersonAddIcon from 'ui/SVG/PersonAddIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import AttachmentIcon from 'ui/SVG/AttachmentIcon';
import SettingsIcon from 'ui/SVG/Settings';
import css from './projects-board.module.scss';
import { BoardGroupByEnum } from 'components/@pages/projects/types';
import clsx from 'clsx';
import { getMockTasks } from 'components/@pages/projects/lib';
import { TasksBoard } from 'components/tasks-board';
import { useTasks } from 'components/tasks-board/lib/hooks';
import Loader from 'components/Loader/Loader';

const ProjectsBoard: React.FC = () => {
    const [groupBy, setGroupBy] = useState(BoardGroupByEnum.STATUS); 
    const { projectData, tasks, isLoading, updateTask } = useTasks();
    // const [tasks, setTasks] = useState(getMockTasks());
    const { daoid } = useParams();

    if(isLoading || !projectData) return <Loader /> 

    return (
        <div className={css.board}>
            <Head 
                classNameRoot={css.board_headComponent}
                breadcrumbs={[
                    { name: "Workspace" },
                    { name: "Projects", href: `/${daoid}/projects` },
                    { 
                        name: projectData.project.title, 
                        href: `/${daoid}/projects/${projectData.project.project_id}`,
                        disabled: true
                    },
                    { name: "Tasks" },
                ]}
            >
                <div className={css.board_head}>
                    <div className={css.board_head_up}>
                        <Head.Title title={projectData.project.title} />
                        
                        <div className={css.board_head_panel}>
                            
                            <h3 className={css.board_head_title}>
                                Reviewer
                            </h3>

                            <ProjectsMember 
                                className={css.board_head_reviewer}
                                values={[
                                    {
                                        member_id: 'dsds',
                                        username: 'dsdsds',
                                        name: 'Somename',
                                        profile_picture: '/img/icons/user-3.png'
                                    }
                                ]}
                                size={36}
                                onChange={() => {}}
                                icon={<PersonAddIcon style={{ width: "55%", height: "55%" }} />}
                            />

                            <Button className={css.board_addColumnBtn} color="transparent">
                                <PlusIcon />
                                <span>New Column</span>
                            </Button>

                            <Button className={css.board_addNewJob} color="green">
                                <span>Post as Job</span>
                            </Button>

                            <Button className={css.board_payoutBtn} color="orange">
                                <span>Payout</span>
                            </Button>

                            <button className={css.board_iconBtn}>
                                <AttachmentIcon />
                            </button>
                            
                            <button className={css.board_iconBtn}>
                                <SettingsIcon />
                            </button>
                        </div>
                    </div>
                    <div className={css.board_group}>
                        {Object.values(BoardGroupByEnum).map(group => (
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
                    <TasksBoard 
                        groupBy={groupBy}
                        items={tasks}
                        columns={projectData.project.columns || []}
                        onChange={() => {}}
                        onUpdate={updateTask}
                    />
                </div>
            </div>
        </div>
    );
}

export default ProjectsBoard;