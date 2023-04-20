import React, { useMemo, useState } from 'react';
import { DropResult } from 'react-beautiful-dnd';
import { ProjectColumn } from '@samudai_xyz/gateway-consumer-types';
import clsx from 'clsx';
import { useHorizontalScroll } from 'hooks/useHorizontalScroll';
import { useScrollbar } from 'hooks/useScrollbar';
import { RequiredFields, groupByStatus } from 'components/@pages/projects/lib';
import { getMockSubTasks } from 'components/@pages/projects/lib/mockTasks';
import { ITemporarySubtaskItem } from 'components/@pages/projects/types';
import { ProjectsSubtasksDetails } from 'components/@pages/projects/ui/projects-subtasks-details';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import { Board } from '../board';
import { Creator } from '../creator';
import { Head } from '../head';
import { Subtask } from '../subtask';
import css from './subtasks-board.module.scss';

interface SubtasksBoardProps {
    columns: ProjectColumn[];
    // tasks: RequiredFields[];
}

const mockItems = getMockSubTasks();

export const SubtasksBoard: React.FC<SubtasksBoardProps> = ({ columns }) => {
    const [items, setItems] = useState(mockItems);
    const { ref, isScrollbar } = useScrollbar<HTMLDivElement>();
    const { subtaskDetailState } = useSubtaskState();
    const { targetRef } = useHorizontalScroll<HTMLDivElement>({
        ignoreElements: '[data-card]'
    });

    const handleChange = (groupIndex: number, { source, destination }: DropResult) => {
        let dbItems = items;
        if (!destination) return null;
        if (source.droppableId === destination.droppableId && source.index === destination.index) {
            return null;
        }
        let sourceItem: ITemporarySubtaskItem | undefined;
        let destinationCol: ITemporarySubtaskItem[] = [];

        // for (let i = 0; i < renderItems.length; i++) {
        //     let { data } = renderItems[i];

        //     if (i !== groupIndex) continue;

        //     for (let col of data) {
        //         if (col.column === destination.droppableId) {
        //             destinationCol = col.items;
        //         }
        //         if (col.column === source.droppableId) {
        //             sourceItem = col.items.find((_, id) => id === source.index);
        //         }
        //     }
        // }

        // if (!sourceItem || !destinationCol) return;

        // let prevItem = destinationCol[destination.index - 1];
        // let nextItem = destinationCol[destination.index];

        // let position = sourceItem.position;

        // if (prevItem && nextItem) {
        //     position = (prevItem.position + nextItem.position) / 2;
        // } else if (prevItem) {
        //     position = prevItem.position + prevItem.position / 2;
        // } else if (nextItem) {
        //     position = nextItem.position / 2;
        // }

        // setItems(
        //     dbItems.map((item) =>
        //         item.subtask_id === sourceItem?.subtask_id
        //             ? {
        //                   ...item,
        //                   status: destination.droppableId,
        //                   position,
        //               }
        //             : item
        //     )
        // );
    };

    const renderItems = useMemo(() => groupByStatus(columns, items), [columns, items]);

    return (
        <>
            <Popup className={css.board}>
                <div className="container">
                    <div
                        ref={targetRef}
                        className={clsx(
                            'orange-scrollbar',
                            css.board_wrapper,
                            isScrollbar && css.board_wrapperScrollbar
                        )}
                    >
                        <Head data={renderItems[0]?.data} />
                        <div ref={ref} className={`orange-scrollbar ${css.board_container}`}>
                            {renderItems.map((item, index) =>
                                item.data.length > 0 ? (
                                    <div className={css.board_box} key={index}>
                                        <Board
                                            data={item.data}
                                            onChange={handleChange.bind(null, index)}
                                            renderElement={(item) => <Subtask data={item} />}
                                            renderCreator={() => <Creator />}
                                        />
                                    </div>
                                ) : null
                            )}
                        </div>
                    </div>
                </div>
            </Popup>
            <PopupBox
                active={subtaskDetailState.active}
                onClose={subtaskDetailState.close}
                effect="side"
                enableScrollOnActive
                children={<ProjectsSubtasksDetails data={subtaskDetailState.payload!} />}
            />
        </>
    );
};
