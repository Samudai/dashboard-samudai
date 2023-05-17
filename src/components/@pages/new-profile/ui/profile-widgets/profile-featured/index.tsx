import React from 'react';
import clsx from 'clsx';
import { useProfile } from 'components/@pages/new-profile/providers';
import { ProjectsSkeleton } from '../../profile-skeleton';
import { useScrollbar } from 'hooks/useScrollbar';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import { ProfileFeaturedModal } from '../profile-featured-modal';
import css from './profile-featured.module.scss';

export const ProfileFeatured: React.FC = () => {
    const { loading } = useProfile();
    const { ref, isScrollbar } = useScrollbar<HTMLDivElement>();

    if(loading) {
        return <ProjectsSkeleton />
    }

    return (
        <div className={css.projects}>
            <h3 className={css.title}>Featured Projects</h3>
            <div
                ref={ref}
                className={clsx(
                    css.content,
                    isScrollbar && css.contentScrollbar,
                    'orange-scrollbar'
                )}
            >
                <ul className={css.list}>
                    {[1, 2, 3, 4, 5, 6, 7].map((index) => (
                        <li className={css.list_item} key={index}>
                            <div className={css.item}>
                                <div className={css.item_img}>
                                    <img
                                        src="/mockup/img/project.jpg"
                                        alt="image"
                                        className="img-cover"
                                    />
                                </div>

                                <div className={css.item_content}>
                                    <h4 className={css.item_category}>Blog</h4>

                                    <h3 className={css.item_title}>Fitness app Project</h3>

                                    <a href="/" target="_blank" className={css.item_link}>
                                        behance.net
                                    </a>

                                    <p className={css.item_text}>
                                        A fitness tracking app that incentives users to take care of
                                        themselves while they earn money.
                                    </p>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            {/* <PopupBox 
                onClose={() => {}}
                children={<ProfileFeaturedModal />}
                active
            /> */}
        </div>
    );
};
