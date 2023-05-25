import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import Sprite from 'components/sprite';
import dayjs from 'dayjs';
import React from 'react';
import ProjectProgress from 'ui/project-progress';
import css from './projects-item.module.scss';
import { TaskResponse } from '@samudai_xyz/gateway-consumer-types';

interface ProjectsItemProps {
    data: TaskResponse
}

export const ProjectsItem: React.FC<ProjectsItemProps> = ({data}) => {
    return (
        <div className={css.root}>

            <div className={`${css.col} ${css.col_1}`}>
                <h3 className={css.title}>{data.title}</h3>
                <p className={css.typeAndDao}>
                    <span>{data?.dao_name}</span>
                    <span>{data?.project_name}</span>
                </p>
            </div>

            <div className={`${css.col} ${css.col_2}`}>
                <ProjectsMember 
                    values={data.assignees || []}
                    disabled
                    maxShow={4}
                />

                <button className={css.chatBtn}>
                    <Sprite url="/img/sprite.svg#message" />
                    {/* <span>20</span> */}
                </button>
            </div>

            <div className={`${css.col} ${css.col_3}`}>
                {!!data?.deadline ? (
                    <p className={css.deadline}>
                        {dayjs(data.deadline).format('MMM DD')}
                    </p>
                ) : (
                    <p className={css.empty_deadline}>
                        No deadline assigned
                    </p>
                )}
            </div>

            <div className={`${css.col} ${css.col_4}`}>
                <div className={css.progress}>
                    <ProjectProgress 
                        className={css.progress_val}
                        done={2} 
                        total={4} 
                    />
                    <p className={css.progress_title}>Sub-Task</p>
                </div>
            </div>

            <div className={`${css.col} ${css.col_5}`}>
                <div 
                    className={css.label} 
                    data-label="to-do" 
                />
            </div>
        </div>
    );
}