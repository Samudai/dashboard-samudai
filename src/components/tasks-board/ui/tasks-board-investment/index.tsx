import { useMemo } from 'react';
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
    groupByStatus,
} from 'components/@pages/projects/lib';
import { ProjectsTaskDetails } from 'components/@pages/projects/ui/projects-task-cr';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { useCreateTask } from 'components/tasks-board/lib/hooks';
import { WithSubtasks, useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import { Board } from '../board';
import { Head } from '../head';
import { Task } from '../task';
import css from '../tasks-board/tasks-board.module.scss';
import { Assignees } from '../assignees';
import { ProjectsPayout, ProjectsPostJob } from 'components/@pages/projects';

interface TasksBoardInvestmentProps {
    className?: string;
    items: TaskResponse[];
    columns: ProjectColumn[];
    project: ProjectResponse;
    onUpdate: (task: ITask, dropResult: DropResult) => void;
}

function TasksBoardInvestmentWrapper({
    className,
    items,
    columns,
    project,
    onUpdate,
}: TasksBoardInvestmentProps) {
    const { subtaskState, detailState, assigneesState, payoutState, postJobState } = useSubtaskState();
    const { targetRef } = useHorizontalScroll<HTMLDivElement>({
        ignoreElements: '[data-card]',
    });
    const { ref, isScrollbar } = useScrollbar<HTMLDivElement>();

    const renderItems = useMemo(() => {
        return groupByStatus(columns, items);
    }, [items, columns]);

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
            position = prevItem.position + 65536;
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
                        menu
                    />
                    <div ref={ref} className={`orange-scrollbar ${css.board_container}`}>
                        {renderItems.map((item, index) =>
                            item.data.length > 0 ? (
                                <div className={css.board_box} key={index}>
                                    <Board
                                        data={item.data}
                                        onChange={handleChange.bind(null, index)}
                                        renderElement={(data, shaking) => (
                                            <Task
                                                data={data}
                                                shaking={null}
                                                fields={['department', 'person']}
                                                investment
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
                children={<SubtasksBoard columns={columns} taskData={subtaskState.payload} />}
            />
            <PopupBox
                active={detailState.active}
                onClose={detailState.close}
                effect="side"
                children={
                    <ProjectsTaskDetails
                        project={project}
                        data={detailState.payload!}
                        columns={columns}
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
                        onClose={payoutState.close}
                        link={{
                            type: 'task',
                            id: payoutState.payload!
                        }}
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

export function TasksBoardInvestment(props: TasksBoardInvestmentProps) {
    return (
        <WithSubtasks>
            <TasksBoardInvestmentWrapper {...props} />
        </WithSubtasks>
    );
}
