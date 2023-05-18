import React from 'react';
import Sprite from 'components/sprite';
import css from './dao-socials.module.scss';

interface DaoSocialsProps {}

export const DaoSocials: React.FC<DaoSocialsProps> = (props) => {
    return (
        <div className={css.socials}>
            <a className={css.socials_link} href="/" target="_blank">
                <Sprite style={{ fill: '#B2FFC3' }} url="/img/sprite.svg#site" />
            </a>

            <a className={css.socials_link} href="/" target="_blank">
                <Sprite style={{ fill: '#AED4FF' }} url="/img/sprite.svg#twitter" />
            </a>

            <a className={css.socials_link} href="/" target="_blank">
                <Sprite style={{ fill: '#DDC3F5' }} url="/img/sprite.svg#discord" />
            </a>
        </div>
    );
};
