import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import usePopup from 'hooks/usePopup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Loader from 'components/Loader/Loader';
import SettingsIcon from 'ui/SVG/Settings';
import Head from 'ui/head';
import css from './projects-board.module.scss';
import ProjectSettings from 'components/project/ProjectSettings';
import { useTypedDispatch } from 'hooks/useStore';
import { changeProjectid } from 'store/features/common/slice';
import clsx from 'clsx';
import { useInvestment } from 'components/tasks-board/lib/hooks/use-investment';
import { TasksBoardInvestment } from 'components/tasks-board/ui/tasks-board-investment';

const InvestmentBoard: React.FC = () => {
    const { projectData, taskData: tasks, isLoading, updateTask } = useInvestment();
    const settingsPopup = usePopup();
    const { daoid } = useParams();
    const dispatch = useTypedDispatch();

    useEffect(() => {
        if (projectData?.project.project_id) {
            dispatch(changeProjectid({ projectid: projectData?.project.project_id}));
        }  
    }, [projectData]);

    if (isLoading || !projectData) return <Loader />;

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
                            <button 
                                className={css.board_iconBtn}
                                onClick={settingsPopup.open}
                            >
                                <SettingsIcon />
                            </button>
                        </div>
                    </div>
                    <div className={css.board_group}>
                        <button
                            className={clsx(
                                css.board_group_btn,
                                css.board_group_btnActive
                            )}
                        >
                            <span>By Status</span>
                        </button>
                    </div>
                </div>
            </Head>
            <div className={css.board_tasks}>
                <div className="container">
                    {projectData?.project && (
                        <TasksBoardInvestment
                            items={tasks}
                            columns={projectData.project.columns || []}
                            project={projectData.project}
                            onUpdate={updateTask}
                        />
                    )}
                </div>
            </div>
            {projectData?.project && (
                <>
                    <PopupBox
                        active={settingsPopup.active}
                        onClose={settingsPopup.close}
                        children={
                            <ProjectSettings
                                onClose={settingsPopup.close}
                                project={projectData.project}
                                members={projectData.project.contributor_list || []}
                            />
                        }
                    />
                </>
            )}
        </div>
    );
};

export default InvestmentBoard;
