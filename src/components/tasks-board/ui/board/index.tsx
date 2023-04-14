import React from 'react';
import { DragDropContext, Draggable, Droppable, OnDragEndResponder } from 'react-beautiful-dnd';
import clsx from 'clsx';
import { SortByStatus } from 'components/@pages/projects/lib';
import { BoardGroupByEnum } from 'components/@pages/projects/types';
import { Task } from '../task';
import css from './board.module.scss';

interface BoardProps {
    className?: string;
    data: SortByStatus[];
    groupBy: BoardGroupByEnum;
    onChange: OnDragEndResponder;
}

export const Board: React.FC<BoardProps> = ({ className, data, onChange, groupBy }) => {
    return (
        <div className={clsx(css.board, className)}>
            <DragDropContext onDragEnd={onChange}>
                {data.map((group) => (
                    <Droppable key={group.column} droppableId={group.column}>
                        {(provided, snapshot) => (
                            <div
                                className={css.board_column}
                                ref={provided.innerRef}
                                {...provided.droppableProps}
                            >
                                {group.items.map((item, index) => (
                                    <Draggable
                                        key={item.task_id}
                                        draggableId={item.task_id}
                                        index={index}
                                    >
                                        {(provided, snapshot) => (
                                            <div
                                                className={css.board_item}
                                                ref={provided.innerRef}
                                                {...provided.draggableProps}
                                                {...provided.dragHandleProps}
                                            >
                                                <Task
                                                    data={item}
                                                    fields={
                                                        groupBy === BoardGroupByEnum.DEPARTMENT
                                                            ? ['person']
                                                            : groupBy ===
                                                              BoardGroupByEnum.CONTRIBUTOR
                                                            ? ['department']
                                                            : ['department', 'person']
                                                    }
                                                />
                                            </div>
                                        )}
                                    </Draggable>
                                ))}
                            </div>
                        )}
                    </Droppable>
                ))}
            </DragDropContext>
        </div>
    );
};
