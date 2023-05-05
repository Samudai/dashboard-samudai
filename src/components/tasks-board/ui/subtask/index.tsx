import React from 'react';
import { useSubtaskState } from 'components/tasks-board/providers/withSubtasks';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import css from './subtask.module.scss';
import { SubTaskResponse } from '@samudai_xyz/gateway-consumer-types';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { Assignees } from '../assignees';
import usePopup from 'hooks/usePopup';

interface SubtaskProps {
    data: SubTaskResponse;
}

export const Subtask: React.FC<SubtaskProps> = ({ data }) => {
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
            >
                <h3 className={css.card_title}>{data.title}</h3>
                <div className={css.card_row}>
                    <div className={css.card_contributor}>
                        <div className={css.card_contributor_img}>
                            <img
                                src={data.created_by_member?.profile_picture || '/img/icons/user-4.png'}
                                className="img-cover"
                                alt="contributor"
                            />
                        </div>
                        <p className={css.card_contributor_name}>
                            {data.created_by_member?.name || 'Unknown'}
                        </p>
                    </div>

                    <button className={css.card_commentsBtn} onClick={assigneesState.open}>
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
