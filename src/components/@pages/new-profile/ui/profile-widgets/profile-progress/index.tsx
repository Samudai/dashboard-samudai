import React from 'react';
import clsx from 'clsx';
import Sprite from 'components/sprite';
import css from './profile-progress.module.scss';

interface ProfileProgressProps {
    progress?: number;
}

export const ProfileProgress: React.FC<ProfileProgressProps> = ({ progress = 3 }) => {
    return (
        <div 
            className={css.progress}
            style={{    backgroundImage: 'url(/img/profile-progress-background.png)' }}
        >
            <ul className={css.bar}>
                {Array.from({ length: 5 }).map((_, id) => (
                    <li
                        className={clsx(css.bar_item, id + 1 <= progress && css.bar_itemActive)}
                        key={id}
                    />
                ))}
            </ul>

            <h3 className={css.title}>
                Complete your Profile to Apply for Jobs (Also get an <span>exclusive PFP</span>)
            </h3>

            <p className={css.text}>
                The DAOs need to know more about you to see if you’re the one!
            </p>

            <div className={css.controls}>
                <button className={css.controls_btn}>
                    <Sprite url="/img/sprite.svg#element-plus" />
                    <span>Add Skill (5)</span>
                </button>
                <button className={css.controls_btn}>
                    <Sprite url="/img/sprite.svg#element-plus" />
                    <span>Add Experience (5)</span>
                </button>
                <button className={css.controls_btn}>
                    <Sprite url="/img/sprite.svg#element-plus" />
                    <span>Add About (5)</span>
                </button>
            </div>
        </div>
    );
};
