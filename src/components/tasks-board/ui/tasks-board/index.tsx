import React, { useMemo, useState } from 'react';
import { DropResult } from 'react-beautiful-dnd';
import clsx from 'clsx';
import {
    countAllTasks,
    getDynamicColumns,
    groupByContributor,
    groupByDepartment,
    groupByStatus,
} from 'components/@pages/projects/lib';
import { BoardGroupByEnum, ITemporaryTaskItem } from 'components/@pages/projects/types';
import { Board } from '../board';
import { Head } from '../head';
import css from './tasks-board.module.scss';
import PlusIcon from 'ui/SVG/PlusIcon';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import { useScrollbar } from 'hooks/useScrollbar';

interface TasksBoardProps {
    className?: string;
    groupBy: BoardGroupByEnum;
    items: ITemporaryTaskItem[];
    onChange: (tasks: ITemporaryTaskItem[]) => void;
}

export const TasksBoard: React.FC<TasksBoardProps> = ({ className, groupBy, items, onChange }) => {
    const [columns, setColumns] = useState(getDynamicColumns(items));
    const { ref, isScrollbar } = useScrollbar<HTMLDivElement>();

    const renderItems = useMemo(() => {
        if (groupBy === BoardGroupByEnum.CONTRIBUTOR) {
            return groupByContributor(columns, items)
        }

        if (groupBy === BoardGroupByEnum.DEPARTMENT) {
            return groupByDepartment(columns, items)
        }

        return groupByStatus(columns, items)
    }, [items, groupBy, columns]);

    const handleChange = (groupIndex: number, { source, destination }: DropResult) => {
        let dbItems = items;
        if (!destination) return null;
        if (
            source.droppableId === destination.droppableId && 
            source.index === destination.index
        ) {
            return null;
        }
        let sourceItem: ITemporaryTaskItem | undefined;
        let destinationCol: ITemporaryTaskItem[] = [];

        for (let i = 0; i < renderItems.length; i++) { 
            let { data } = renderItems[i];

            if(i !== groupIndex) continue;

            for (let col of data) {
                if (col.column === destination.droppableId) {
                    destinationCol = col.items;
                }
                if (col.column === source.droppableId) {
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

        onChange(
            dbItems.map((item) =>
                item.task_id === sourceItem?.task_id
                    ? {
                          ...item,
                          status: destination.droppableId,
                          position,
                      }
                    : item
            )
        );
    };

    return (
        <div className={clsx(css.board, className)}>
            <div className={clsx(
                "orange-scrollbar",
                css.board_wrapper,
                isScrollbar && css.board_wrapperScrollbar
            )}>
                <Head data={renderItems[0]?.data} />
                <div 
                    ref={ref}
                    className={`orange-scrollbar ${css.board_container}`}
                >
                    {renderItems.map((item, index) => item.data.length > 0 ? (
                        <div className={css.board_box} key={index} >
                            {["contributor", "department"].includes(item.type) && (
                                <div className={css.board_heading}>
                                    {item.type === "department" && (
                                        <p className={css.board_department}>{item.department}</p>
                                    )}
                                    {item.type === "contributor" && (
                                        <div className={css.board_contributor}>
                                            <div className={css.board_contributor_img}>
                                                <img 
                                                    src={item.contributor.profile_picture || "/img/icons/user-4.png"} 
                                                    className="img-cover" 
                                                    alt="contributor"
                                                />
                                            </div>
                                            <p className={css.board_contributor_name}>
                                                {item.contributor.name || "Unknown"}
                                            </p>
                                        </div>
                                    )}
                                    <p className={css.board_count}>{countAllTasks(item.data)}</p>
                                    <button className={css.board_addTask}>
                                        <PlusIcon />
                                    </button>
                                    <SettingsDropdown className={css.board_settings}>
                                        <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                                        <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                                        <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                                    </SettingsDropdown>
                                </div>
                            )}
                            <Board 
                                data={item.data} 
                                groupBy={groupBy}
                                onChange={handleChange.bind(null, index)} 
                            />
                        </div>
                    ) : null)}
                </div>
            </div>
        </div>
    );
};
