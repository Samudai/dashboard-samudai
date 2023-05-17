import Sprite from 'components/sprite';
import React from 'react';
import css from './profile-connection-item.module.scss';

interface ProfileConnectionItemProps {

}

export const ProfileConnectionItem: React.FC<ProfileConnectionItemProps> = (props) => {
    return (
        <div className={css.root}>
            <div className={css.img}>
                <img 
                    src="/img/icons/user-3.png" 
                    alt="avatar" 
                    className="img-cover" 
                />
            </div>

            <div className={css.content}>
                <h3 className={css.name}>Alena Williams</h3>
                <p className={css.position}>Senior UI Designer</p>
            </div>

            <button className={css.btn}>
                <Sprite url="/img/sprite.svg#message" />
            </button>
        </div>
    );
}