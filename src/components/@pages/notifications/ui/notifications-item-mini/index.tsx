import dayjs from 'dayjs';
import React from 'react';
import { NotificationProps } from '../notifications-item/types';
import css from './notifications-item-mini.module.scss';

export const NotificationsItemMini: React.FC<NotificationProps> = (props) => {

    const tags = props.tags?.length ? (
        <div className={css.tags}>
            <ul className={css.tags_list}>
                {props.tags.map((item) => (
                    <li 
                        className={css.tags_item} 
                        key={item}
                    >
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </div>
    ) : null;

    return (
        <div className={css.root}>
            {(props.type === 'not-8' || props.type === 'not-9') && (
                <div className={css.profile_picture}>
                    <img 
                        src={props.user?.profile_picture || '/img/icons/user-4.png'} 
                        alt={props.user?.name} 
                        className="img-cover"
                    />
                </div>
            )}

            <div className={css.content}>
                {props.type === 'not-8' && (
                    <>
                        <h3 className={css.title}>{props.title}</h3>
                        
                        <p className={css.info}>
                            <span>{dayjs(props.date).fromNow()}</span>
                            <span>Heads Up</span>
                        </p>

                        <p className={css.text}>
                            {props.text}
                        </p>

                        <div className={css.controls}>
                            <button 
                                className={css.controls_btn} 
                                onClick={props.onDelete}
                            >
                                <span>Delete</span>
                            </button>

                            <button 
                                className={css.controls_btn} 
                                onClick={props.onAccept}
                            >
                                <span>Accept</span>
                            </button>
                        </div>
                    </>
                )}

                {props.type === 'not-9' && (
                    <>
                        <h3 className={css.title}>{props.title}</h3>
                        <p className={css.info}>
                            <span>{dayjs(props.date).fromNow()}</span>
                            {/* <span>Heads Up</span> */}
                        </p>
                    
                    </>
                )}

                {tags}
            </div>
        </div>
    );
}