import React from 'react';
import css from './content-skeleton.module.scss';

export const ContentSkeleton: React.FC = () => {
    return (
        <div className={css.root}>
            <span className={css.msg_1} />
            <span className={css.msg_2} />
            <span className={css.msg_3} />

            <p className={css.text}>Your conversations appear here with people.</p>
        </div>
    );
};
