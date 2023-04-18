import { RequiredFields } from 'components/@pages/projects/lib';
import React from 'react';
import CommentsIcon from 'ui/SVG/CommentsIcon';
import css from './subtask.module.scss';

interface SubtaskProps {
    data: RequiredFields & {
        title: string;
    };
}

export const Subtask: React.FC<SubtaskProps> = ({ data }) => {
    return (
        <div className={css.card}>
            <h3 className={css.card_title}>{data.title}</h3>
            <div className={css.card_row}>
                <div className={css.card_contributor}>
                    <div className={css.card_contributor_img}>
                        <img 
                            src={data.created_by_member?.profile_picture || "/img/icons/user-4.png"} 
                            className="img-cover" 
                            alt="contributor"
                        />
                    </div>
                    <p className={css.card_contributor_name}>{data.created_by_member?.name || "Unknown"}</p>
                </div>

                <button className={css.card_commentsBtn}>
                    <CommentsIcon />
                    <span>20</span>
                </button>
            </div>
        </div>
    );
}