import clsx from 'clsx';
import { ProfileSidebar, useProfile, ProfileProvider } from 'components/@pages/new-profile';
import React from 'react';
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
    head
}) => {
    const { initiated } = useProfile(); 

    return (
        <ProfileProvider>
            <div className={clsx(css.profile, className)}>
                {head}
                <div className="container">
                    <div className={css.profile_row}>
                        {!disableSidebar && initiated && (
                            <div className={css.profile_sidebar}>
                                <ProfileSidebar />
                            </div>
                        )}
                        <div className={css.profile_content}>
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </ProfileProvider>
    );
}

export default ProfileLayout;