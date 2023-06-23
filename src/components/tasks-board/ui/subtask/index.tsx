import React from 'react';
import { useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import css from './subtask.module.scss';
import { SubTaskResponse } from '@samudai_xyz/gateway-consumer-types';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { Assignees } from '../assignees';
import usePopup from 'hooks/usePopup';
import Members from 'ui/new-members';
import Sprite from 'components/sprite';

interface SubtaskProps {
    data: SubTaskResponse;
    deleteSubTask?: (subtask_id: string) => void;
}

export const Subtask: React.FC<SubtaskProps> = ({ data, deleteSubTask }) => {
    const { subtaskDetailState } = useSubtaskState();
    const assigneesState = usePopup();

    const handleOpen = (ev: React.MouseEvent<HTMLDivElement>) => {
        let target = ev.target as HTMLDivElement;
        if (target.closest('button')) return;
        subtaskDetailState.open(data);
    };

    return (
        <>
            <div 
                className={css.card} 
                onClick={handleOpen}
                data-card
                data-analytics-click='subtask_card_click'
            >
                <div className={css.card_top}>
                    <h3 className={css.card_title}>{data.title}</h3>
                    {deleteSubTask && (
                        <div className={css.card_right}>
                            <button className={css.card_removeBtn} onClick={() => deleteSubTask(data.subtask_id!)}>
                                <Sprite 
                                    url="/img/sprite.svg#cross-box"
                                />
                            </button>
                        </div>
                    )}
                </div>
                <div className={css.card_row}>
                    <div className={css.card_contributor}>
                        <Members
                            maxShow={4}
                            members={data.assignees || []}
                            size={30}
                        />
                    </div>

                    <button className={css.card_commentsBtn} onClick={assigneesState.open} data-analytics-click='subtask_card_chat'>
                        <CommentsIcon />
                        <span>Chat</span>
                    </button>
                </div>
            </div>
            <PopupBox 
                active={assigneesState.active}
                onClose={assigneesState.close}
                effect="side"
                children={
                    <Assignees subtaskData={data} onClose={assigneesState.close} />
                }
            />
        </>
    );
};
