import { ProjectsMember } from 'components/@pages/projects/ui/projects-member';
import Sprite from 'components/sprite';
import dayjs from 'dayjs';
import React from 'react';
import ProjectProgress from 'ui/project-progress';
import css from './projects-item.module.scss';

interface ProjectsItemProps {

}

export const ProjectsItem: React.FC<ProjectsItemProps> = (props) => {
    return (
        <div className={css.root}>

            <div className={`${css.col} ${css.col_1}`}>
                <h3 className={css.title}>Fitness app Project</h3>
                <p className={css.typeAndDao}>
                    <span>Erudite DAO</span>
                    <span>Technology</span>
                </p>
            </div>

            <div className={`${css.col} ${css.col_2}`}>
                <ProjectsMember 
                    values={[
                        { member_id: '1', username: '123', profile_picture: '/img/icons/user-1.png' },
                        { member_id: '2', username: '123', profile_picture: '/img/icons/user-2.png' },
                        { member_id: '3', username: '123', profile_picture: '/img/icons/user-3.png' },
                        { member_id: '4', username: '123', profile_picture: '/img/icons/user-4.png' },
                    ]}
                    disabled
                    maxShow={4}
                />

                <button className={css.chatBtn}>
                    <Sprite url="/img/sprite.svg#message" />
                    <span>20</span>
                </button>
            </div>

            <div className={`${css.col} ${css.col_3}`}>
                <p className={css.deadline}>
                    {dayjs('2023-05-19T16:26:22.237Z').format('MMM DD')}
                </p>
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