import { ITemporarySubtaskItem } from 'components/@pages/projects/types';
import React from 'react';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import css from './subtask.module.scss';

interface SubtaskProps {
    data: ITemporarySubtaskItem;
}

export const Subtask: React.FC<SubtaskProps> = ({ data }) => {
    return (
        <div className={css.card}>
            <h3 className={css.card_title}>{data.title}</h3>
            <div className={css.card_row}>
                <div className={css.card_contributor}>
                    <div className={css.card_contributor_img}>
                        <img 
                            src={data.created_by.profile_picture || "/img/icons/user-4.png"} 
                            className="img-cover" 
                            alt="contributor"
                        />
                    </div>
                    <p className={css.card_contributor_name}>{data.created_by.name || "Unknown"}</p>
                </div>

                <button className={css.card_commentsBtn}>
                    <CommentsIcon />
                    <span>{data.comments}</span>
                </button>
            </div>
        </div>
    );
}