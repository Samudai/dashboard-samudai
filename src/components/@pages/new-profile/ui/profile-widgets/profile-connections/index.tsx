import React from 'react';
import { useProfile } from 'components/@pages/new-profile/providers';
import Sprite from 'components/sprite';
import { ProfileConnectionItem } from '../../profile-connection-item';
import { ConnectionsSkeleton } from '../../profile-skeleton';
import css from './profile-connections.module.scss';
import { useFetchProfileDaos } from 'components/@pages/new-profile/lib/hooks';
import { JobsChat } from 'components/@pages/new-jobs';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import usePopup from 'hooks/usePopup';
import { IMember } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';

export const ProfileConnections = () => {
    const { connections } = useFetchProfileDaos();
    const { loading } = useProfile();

    const assigneesState = usePopup<{
        member: IMember;
    }>();
    
    if(loading) {
        return <ConnectionsSkeleton />
    }

    return (
        <div className={css.root}>
            <h3 className={css.title}>
                <span className={css.title_text}>Recent Connections</span>
                <button className={css.title_btn}>
                    <Sprite url="/img/sprite.svg#arrow-send" />
                </button>
            </h3>

            <div className={css.content}>
                <ul className={css.list}>
                    {connections?.connections.map((item) => (
                        <li className={css.list_item} key={item.member_id}>
                            <ProfileConnectionItem
                                data={item}
                                onChatClick={() => assigneesState.open({
                                    member: {
                                        member_id: item?.member_id!,
                                        username: item?.username!,
                                        profile_picture: item?.profile_picture,
                                        name: item?.name,
                                    }
                                })}
                            />
                        </li>
                    ))}
                </ul>
            </div>

            <PopupBox 
                active={assigneesState.active}
                onClose={assigneesState.close}
                effect="side"
                children={
                    <JobsChat member={assigneesState.payload?.member!} onClose={assigneesState.close} />
                }
            />
        </div>
    );
}