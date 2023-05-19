import React, { useState } from 'react';
import {
    AssignedTasks,
    PersonalTasks,
    ProjectsStat,
    useFetchProfileProjects,
} from 'components/@pages/profile-projects';
import { ProjectsSkeleton } from 'components/@pages/profile-projects';
import Sprite from 'components/sprite';
import { TasksBoard } from 'components/tasks-board';
import Button from 'ui/@buttons/Button/Button';
import Head from 'ui/head';
import Tabs from 'ui/tabs/tabs';
import css from './projects.module.scss';
import { useLoading } from 'hooks/use-loading';

const Projects = () => {
    const loading = useLoading(3000);
    const data = useFetchProfileProjects();
    const [tab, setTab] = useState<string>('assigned tasks');

    return (
        <div className={css.root}>
            <Head
                breadcrumbs={[{ name: 'Profile' }, { name: 'Projects' }]}
                breadcrumbsComp={
                    <div className={css.controls}>
                        <button className={css.controls_inviteBtn}>
                            <Sprite url="/img/sprite.svg#profile-add" />
                            <span>Invite</span>
                        </button>

                        <Button className={css.controls_customizeBtn}>
                            <Sprite url="/img/sprite.svg#settings" />
                            <span>Customize</span>
                        </Button>
                    </div>
                }
            />

            <div className="container">
                {loading && (
                    <div className={css.content}>
                        <ProjectsSkeleton />
                    </div>
                )}
                {!loading && (
                    <div className={css.content}>
                        <div className={css.stat}>
                            <div className={css.stat_item}>
                                <ProjectsStat
                                    icon={
                                        <Sprite
                                            style={{ stroke: '#FFBF87' }}
                                            url="/img/sprite.svg#document-normal"
                                        />
                                    }
                                    value="12"
                                    title="Overdue\nTasks"
                                />
                            </div>

                            <div className={css.stat_item}>
                                <ProjectsStat
                                    icon={
                                        <Sprite
                                            style={{ stroke: '#CCFBD9' }}
                                            url="/img/sprite.svg#tasks"
                                        />
                                    }
                                    value="7"
                                    title="Ongoing\nTasks"
                                />
                            </div>

                            <div className={css.stat_item}>
                                <ProjectsStat
                                    icon={
                                        <Sprite
                                            style={{ stroke: '#FFF7AC' }}
                                            url="/img/sprite.svg#format-circle"
                                        />
                                    }
                                    value="20"
                                    title="Total Tasks\nTaken"
                                />
                            </div>

                            <div className={css.stat_item}>
                                <ProjectsStat
                                    icon={
                                        <Sprite
                                            style={{ stroke: '#FFF7AC' }}
                                            url="/img/sprite.svg#3ssquare"
                                        />
                                    }
                                    value="55"
                                    title="Tasks under\nreview"
                                />
                            </div>

                            <div className={css.stat_item}>
                                <ProjectsStat
                                    icon={
                                        <Sprite
                                            style={{ stroke: '#FDC087' }}
                                            url="/img/sprite.svg#box-search"
                                        />
                                    }
                                    value="12"
                                    title="Overdue\nTasks"
                                />
                            </div>
                        </div>

                        <div className={css.tabs}>
                            <Tabs
                                activeTab={tab}
                                tabs={[{ name: 'assigned tasks' }, { name: 'personal tasks' }]}
                                onChange={(tab) => setTab(tab.name)}
                            />
                        </div>

                        {tab === 'assigned tasks' && <AssignedTasks />}
                        {tab === 'personal tasks' && <PersonalTasks />}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Projects;
