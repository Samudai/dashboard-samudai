import React from 'react';
import dayjs from 'dayjs';
import { useConnection } from 'hooks/use-connection';
import usePopup from 'hooks/usePopup';
import { ProjectsList } from 'components/@pages/projects';
import { useFetchProjects } from 'components/@pages/projects/lib';
import { ProjectsTaskCr } from 'components/@pages/projects/ui/projects-task-cr';
import Calendar from 'components/@pages/totalProjects/elements/Calendar';
import ProjectCreate from 'components/@popups/ProjectCreate/ProjectCreate';
import ProjectImport from 'components/@popups/ProjectImport/ProjectImport';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Loader from 'components/Loader/Loader';
import NotionPopup from 'components/UserProfile/ImportNotionIntegrate';
import Button from 'ui/@buttons/Button/Button';
import ImportIcon from 'ui/SVG/ImportIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import IncreaseIcon from 'ui/SVG/chart/IncreaseIcon';
import Head from 'ui/head';
import css from './projects.module.scss';

const Projects: React.FC = () => {
    const { isLoading, projects, fetchProjects } = useFetchProjects();
    const { notion } = useConnection();
    const importModal = usePopup();
    const notionModal = usePopup();
    const createModal = usePopup();

    const onImport = () => {
        if (notion.connected) {
            importModal.open();
        } else {
            notionModal.open();
        }
    };

    return (
        <div className={css.projects}>
            <Head breadcrumbs={[{ name: 'Workspace' }, { name: 'Projects' }]}>
                <div className={css.projects_header}>
                    <Head.Title title="Projects Summary" />

                    <div className={css.projects_center}>
                        <p className={css.projects_center_rate}>
                            <span>On time completed rate</span> <strong>90%</strong>
                        </p>
                        <p className={css.projects_center_label}>
                            <IncreaseIcon />
                            <span>3.1%</span>
                        </p>
                    </div>

                    <div className={css.projects_controls}>
                        <Button
                            className={css.projects_controls_btn}
                            onClick={createModal.open}
                            color="green"
                        >
                            <PlusIcon />
                            <span>New Project</span>
                        </Button>
                        <Button
                            className={css.projects_controls_btn}
                            onClick={onImport}
                            color="orange"
                        >
                            <ImportIcon />
                            <span>Import Project</span>
                        </Button>
                    </div>
                </div>
            </Head>
            {isLoading && <Loader />}
            {!isLoading && (
                <div className={css.projects_content}>
                    <div className="container">
                        <ProjectsList
                            projects={projects.filter((p) => p.pinned)}
                            maxShow={3}
                            isBoard
                            version="lite"
                        />

                        <div className={css.projects_projects}>
                            <ProjectsList projects={projects} maxShow={6} isBoard />
                        </div>

                        <Calendar projects={projects} />
                    </div>
                </div>
            )}

            <PopupBox
                active={importModal.active}
                onClose={importModal.close}
                children={<ProjectImport fetch1={fetchProjects} onClose={importModal.close} />}
            />
            <PopupBox
                active={notionModal.active}
                onClose={notionModal.close}
                children={<NotionPopup onClose={notionModal.close} />}
            />
            <PopupBox
                active={createModal.active}
                onClose={createModal.close}
                children={<ProjectCreate onClose={createModal.close} />}
            />
            {/* <PopupBox
                active
                onClose={() => {}}
                effect="side"
                children={
                    <ProjectsTaskCr
                        data={{
                            column: 'Backlog',
                            comments: [
                                {
                                    created_by: {
                                        member_id: 'dsd',
                                        username: 'dasda',
                                        name: 'dsd',
                                        profile_picture: '/img/icons/user-3.png',
                                    },
                                    id: 'sdsds',
                                    text: 'I live in any area that drives experience — whether it’s initial exploration, critically refining ...',
                                    createdAt: '2023-04-13T00:14:15.457Z',
                                },
                                {
                                    created_by: {
                                        member_id: 'dsd',
                                        username: 'dasda',
                                        name: 'dsd',
                                        profile_picture: '/img/icons/user-4.png',
                                    },
                                    id: 'qwewqe',
                                    text: 'I live in any area that drives experience — whether it’s initial exploration, critically refining ...',
                                    createdAt: '2023-04-13T00:22:15.457Z',
                                },
                                {
                                    created_by: {
                                        member_id: 'dsd',
                                        username: 'dasda',
                                        name: 'dsd',
                                        profile_picture: '/img/icons/user-3.png',
                                    },
                                    id: 'sdsds',
                                    text: 'I live in any area that drives experience — whether it’s initial exploration, critically refining I live in any area that drives experience — whether it’s initial exploration, critically refining ...',
                                    createdAt: '2023-04-13T00:25:15.457Z',
                                },
                            ],
                            contributors: [
                                {
                                    member_id: 'sds',
                                    username: 'daymere',
                                    name: 'Daymere',
                                    profile_picture: '/img/icons/user-4.png',
                                },
                            ],
                            deadline: '2023-04-22T19:18:13.425Z',
                            departments: [
                                { value: 'design', label: 'UI Design' },
                                { value: 'dev', label: 'Development' },
                                { value: 'animation', label: 'Animation' },
                            ],
                            description: `
                                <p>I live in any area that drives experience — whether it’s initial exploration, critically refining user flows and functionality, or polishing the visuals. I help <strong>businesses develop their product</strong> and iterate quickly to deliver meaningful, successful results.</p>
                            `,
                            files: [],
                            reviewer: null,
                            subtasks: [],
                            title: 'New Task',
                        }}
                    />
                }
            /> */}
        </div>
    );
};

export default Projects;
