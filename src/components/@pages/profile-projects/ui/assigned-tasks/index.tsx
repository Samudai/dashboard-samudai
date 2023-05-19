import Sprite from 'components/sprite';
import React, { useState } from 'react';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import { ProjectsItem } from '../projects-item';
import { ProjectsSearch } from '../projects-search';
import { ProjectsSkeleton } from '../projects-skeleton';
import css from './assigned-tasks.module.scss';

interface AssignedTasksProps {

}

const tempProjects = [
    { project_id: '1', title: 'Erudite DAO' },
    { project_id: '2', title: 'Biryani DAO' },
    { project_id: '3', title: 'Lex DAO' },
    { project_id: '4', title: 'Kush DAO' },
    { project_id: '5', title: 'DMR DAO' },
];

export const AssignedTasks: React.FC<AssignedTasksProps> = (props) => {
    const isEmpty = false;
    
    return (
        <div className={css.root}>
            <div className={css.head}>
                <div className={css.head_search_col}>
                    <ProjectsSearch projects={tempProjects} />
                </div>

                <div className={css.head_last}>
                    <button className={css.due}>
                        <span>Due Latest</span>
                        <Sprite url="/img/sprite.svg#arrow-down" />
                    </button>
                    
                    <button className={css.progress}>
                        <span>Todo</span>
                        <Sprite url="/img/sprite.svg#arrow-down" />
                    </button>
                </div>
            </div>

            {!isEmpty && (
                <ul className={css.list}>
                    {tempProjects.map((item) => (
                        <li 
                            className={css.list_item} 
                            key={item.project_id}
                        >
                            <ProjectsItem 

                            />
                        </li>
                    ))}
                </ul>
            )}

            {isEmpty && (
                <div className={css.empty}>
                    <img 
                        src="/img/project-empty.svg"
                        alt="svg"
                        className={css.empty_img}
                    />

                    <p className={css.empty_text}>
                        Your Projects appear in here.
                        Create a project and track.
                    </p>

                    <Button 
                        className={css.empty_btn} 
                        color="orange-outlined"
                    >
                        <span>Create a Project</span>
                    </Button>
                </div>
            )}
        </div>
    );
}