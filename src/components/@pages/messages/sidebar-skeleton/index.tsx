import { Skeleton } from 'components/new-skeleton';
import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import css from './sidebar-skeleton.module.scss';

export const SidebarSkeleton: React.FC = () => {
    return (
        <div className={css.empty}>
            <img 
                className={css.empty_img} 
                src="/img/add-friend.svg" 
                alt="fr" 
            />

            <p className={css.empty_text}>
                <span>Connect and meet new people in discovery.</span>
                {/* <span>Connect Now!</span> */}
            </p>

            <Button
                className={css.empty_discoverBtn}
                color="orange-outlined"

            >
                <span>Connect Now!</span>
            </Button>

            <ul className={css.list}>
                {[1,2,3,4].map((index) => (
                    <li 
                        className={css.list_item}
                        key={index}
                    >
                        <Skeleton 
                            styles={{
                                height: 89,
                                borderRadius: 8
                            }}
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}