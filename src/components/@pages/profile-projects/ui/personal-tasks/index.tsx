import React from 'react';
import { TasksBoard } from 'components/tasks-board';
import css from './personal-tasks.module.scss';

interface PersonalTasksProps {}

export const PersonalTasks: React.FC<PersonalTasksProps> = (props) => {
    return (
        <div className={css.tasks}>
            <TasksBoard
                columns={[
                    { column_id: 1, name: 'Backlog' },
                    { column_id: 2, name: 'To Do' },
                    { column_id: 3, name: 'In Progress' },
                    { column_id: 4, name: 'In Review' },
                    { column_id: 5, name: 'Done' },
                ]}
                items={[
                    {
                        col: 1,
                        created_by: 'sds',
                        position: 55555,
                        project_id: '1',
                        title: 'Animationd',
                    },
                    {
                        col: 1,
                        created_by: 'sds',
                        position: 10000,
                        project_id: '2',
                        title: 'Animationd 2',
                    },
                    
                    {
                        col: 2,
                        created_by: 'sds',
                        position: 55555,
                        project_id: '1',
                        title: 'Animationd',
                    },
                    {
                        col: 3,
                        created_by: 'Some task',
                        position: 5555,
                        project_id: '2',
                        title: 'Animationd 2',
                    },
                ]}
                onChangeOption={() => {}}
                onUpdate={() => {}}
                option={null}
                project={
                    {
                        created_by: '123',
                        link_id: '123',
                        project_type: '',
                        title: 'dsasdasdas',
                        type: 'dsad',
                    } as any
                }
            />
        </div>
    );
};
