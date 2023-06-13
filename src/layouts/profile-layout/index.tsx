import React from 'react';
import clsx from 'clsx';
import { ProfileProvider, ProfileSidebar, useProfile } from 'components/@pages/new-profile';
import css from './profile-layout.module.scss';

interface ProfileLayoutProps {
    disableSidebar?: boolean;
    className?: string;
    children: React.ReactNode;
    head?: React.ReactNode;
}

const ProfileLayout: React.FC<ProfileLayoutProps> = ({
    className,
    disableSidebar,
    children,
    head,
}) => {
    const { initiated } = useProfile();

    return (
        <ProfileProvider data-analytics-page="contributor_profile_page">
            <div className={clsx(css.profile, className)}>
                {head}
                <div className="container">
                    <div className={css.profile_row}>
                        {!disableSidebar && initiated && (
                            <div
                                className={css.profile_sidebar}
                                data-analytics-parent="profile_left_sidebar"
                            >
                                <ProfileSidebar />
                            </div>
                        )}
                        <div className={css.profile_content}>{children}</div>
                    </div>
                </div>
            </div>
        </ProfileProvider>
    );
};

export default ProfileLayout;
