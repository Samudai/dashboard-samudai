import React, { useMemo } from 'react';
import { DropResult } from 'react-beautiful-dnd';
import { SubtasksBoard } from '../subtasks-board';
import {
    Task as ITask,
    ProjectColumn,
    ProjectResponse,
    TaskResponse,
} from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { useHorizontalScroll } from 'hooks/useHorizontalScroll';
import { useScrollbar } from 'hooks/useScrollbar';
import {
    countAllTasks,
    groupByContributor,
    groupByDepartment,
    groupByStatus,
} from 'components/@pages/projects/lib';
import { BoardGroupByEnum, ProjectOption } from 'components/@pages/projects/types';
import { ProjectsTaskDetails } from 'components/@pages/projects/ui/projects-task-cr';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { useCreateTask } from 'components/tasks-board/lib/hooks';
import { WithSubtasks, useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import PlusIcon from 'ui/SVG/PlusIcon';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import { Board } from '../board';
import { Creator } from '../creator';
import { Head } from '../head';
import { Task } from '../task';
import css from './tasks-board.module.scss';
import { Assignees } from '../assignees';
import { ProjectsPayout, ProjectsPostJob } from 'components/@pages/projects';

interface TasksBoardProps {
    className?: string;
    groupBy: BoardGroupByEnum;
    items: TaskResponse[];
    columns: ProjectColumn[];
    project: ProjectResponse;
    option: ProjectOption;
    onChangeOption: (option: ProjectOption) => void;
    onUpdate: (task: ITask, dropResult: DropResult) => void;
}

function TasksBoardWrapper({
    className,
    groupBy,
    items,
    columns,
    project,
    onUpdate,
    option,
    onChangeOption
}: TasksBoardProps) {
    const { subtaskState, detailState, assigneesState, payoutState, postJobState } = useSubtaskState();
    const { targetRef } = useHorizontalScroll<HTMLDivElement>({
        ignoreElements: '[data-card]',
    });
    const { ref, isScrollbar } = useScrollbar<HTMLDivElement>();
    const { onSubmit } = useCreateTask();

    const renderItems = useMemo(() => {
        if (groupBy === BoardGroupByEnum.CONTRIBUTOR) {
            return groupByContributor(columns, items);
        }

        if (groupBy === BoardGroupByEnum.DEPARTMENT) {
            return groupByDepartment(columns, items);
        }

        return groupByStatus(columns, items);
    }, [items, groupBy, columns]);

    const handleChange = (groupIndex: number, dropResult: DropResult) => {
        const { source, destination } = dropResult;
        if (!destination) return null;
        if (source.droppableId === destination.droppableId && source.index === destination.index) {
            return null;
        }
        let sourceItem: TaskResponse | undefined;
        let destinationCol: TaskResponse[] = [];

        for (let i = 0; i < renderItems.length; i++) {
            let { data } = renderItems[i];

            if (i !== groupIndex) continue;

            for (let col of data) {
                if (col.column.column_id.toString() === destination.droppableId) {
                    destinationCol = col.items;
                }
                if (col.column.column_id.toString() === source.droppableId) {
                    sourceItem = col.items.find((_, id) => id === source.index);
                }
            }
        }

        if (!sourceItem || !destinationCol) return;

        let prevItem = destinationCol[destination.index - 1];
        let nextItem = destinationCol[destination.index];

        let position = sourceItem.position;

        if (prevItem && nextItem) {
            position = (prevItem.position + nextItem.position) / 2;
        } else if (prevItem) {
            position = prevItem.position + prevItem.position / 2;
        } else if (nextItem) {
            position = nextItem.position / 2;
        }

        onUpdate(
            {
                ...sourceItem,
                position,
                col: +destination.droppableId,
            },
            dropResult
        );
    };

    const handleCreateTask = (title: string, columnId: number) => {
        return onSubmit(
            {
                columnId,
                title,
                contributors: [],
                description: '',
                deadline: undefined,
            },
            project
        );
    };

    return (
        <>
            <div className={clsx(css.board, className)}>
                <div
                    ref={targetRef}
                    className={clsx(
                        'orange-scrollbar',
                        css.board_wrapper,
                        isScrollbar && css.board_wrapperScrollbar
                    )}
                >
                    <Head
                        data={
                            renderItems[0]?.data || columns.map((column) => ({ column, items: [] }))
                        }
                    />
                    <div ref={ref} className={`orange-scrollbar ${css.board_container}`}>
                        {renderItems.map((item, index) =>
                            item.data.length > 0 ? (
                                <div className={css.board_box} key={index}>
                                    {['contributor', 'department'].includes(item.type) && (
                                        <div className={css.board_heading}>
                                            {item.type === 'department' && (
                                                <p className={css.board_department}>
                                                    {item.department}
                                                </p>
                                            )}
                                            {item.type === 'contributor' && item.contributor && (
                                                <div className={css.board_contributor}>
                                                    <div className={css.board_contributor_img}>
                                                        <img
                                                            src={
                                                                item.contributor.profile_picture ||
                                                                '/img/icons/user-4.png'
                                                            }
                                                            className="img-cover"
                                                            alt="contributor"
                                                        />
                                                    </div>
                                                    <p className={css.board_contributor_name}>
                                                        {item.contributor.name || 'Unknown'}
                                                    </p>
                                                </div>
                                            )}
                                            <p className={css.board_count}>
                                                {countAllTasks(item.data)}
                                            </p>
                                            <button className={css.board_addTask}>
                                                <PlusIcon />
                                            </button>
                                            <SettingsDropdown className={css.board_settings}>
                                                <SettingsDropdown.Item>
                                                    Option 1
                                                </SettingsDropdown.Item>
                                                <SettingsDropdown.Item>
                                                    Option 1
                                                </SettingsDropdown.Item>
                                                <SettingsDropdown.Item>
                                                    Option 1
                                                </SettingsDropdown.Item>
                                            </SettingsDropdown>
                                        </div>
                                    )}
                                    <Board
                                        data={item.data}
                                        onChange={handleChange.bind(null, index)}
                                        renderElement={(data, shaking) => (
                                            <Task
                                                data={data}
                                                shaking={option}
                                                cancelShaking={() => onChangeOption(null)}
                                                fields={
                                                    groupBy === BoardGroupByEnum.DEPARTMENT
                                                        ? ['person']
                                                        : groupBy === BoardGroupByEnum.CONTRIBUTOR
                                                        ? ['department']
                                                        : ['department', 'person']
                                                }
                                            />
                                        )}
                                        renderCreator={(columnId) => (
                                            <Creator
                                                columnId={columnId}
                                                onSubmit={handleCreateTask}
                                            />
                                        )}
                                    />
                                </div>
                            ) : null
                        )}
                    </div>
                </div>
            </div>
            <PopupBox
                active={subtaskState.active}
                onClose={subtaskState.close}
                effect="bottom"
                children={<SubtasksBoard columns={columns} />}
            />
            <PopupBox
                active={detailState.active}
                onClose={detailState.close}
                effect="side"
                children={
                    <ProjectsTaskDetails
                        project={project}
                        data={detailState.payload!}
                        column={columns.find((col) => col.column_id === detailState.payload?.col)!}
                    />
                }
            />
            <PopupBox 
                active={assigneesState.active}
                onClose={assigneesState.close}
                effect="side"
                children={
                    <Assignees />
                }
            />
            <PopupBox 
                active={payoutState.active}
                onClose={payoutState.close}
                effect="side"
                children={
                    <ProjectsPayout 
                        data={payoutState.payload!} 
                        onClose={payoutState.close}
                    />
                }
            />
            <PopupBox 
                active={postJobState.active}
                onClose={postJobState.close}
                effect="side"
                children={
                    <ProjectsPostJob 
                        data={postJobState.payload!} 
                        onClose={postJobState.close}
                    />
                }
            />
        </>
    );
}

export function TasksBoard(props: TasksBoardProps) {
    return (
        <WithSubtasks>
            <TasksBoardWrapper {...props} />
        </WithSubtasks>
    );
}
