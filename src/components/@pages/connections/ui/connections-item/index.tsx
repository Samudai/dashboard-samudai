import clsx from 'clsx';
import { DaoTags, IconsList } from 'components/@pages/new-discovery';
import Sprite from 'components/sprite';
import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import css from './connections-item.module.scss';
import { MembersEnums, MemberResponse } from '@samudai_xyz/gateway-consumer-types';
import { JobsChat } from 'components/@pages/new-jobs';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import usePopup from 'hooks/usePopup';
import { IMember } from '@samudai_xyz/gateway-consumer-types/dist/types/project/types';
import { useFetchProfileDaos } from 'components/@pages/new-profile';

interface ConnectionsItemProps {
    data: MemberResponse;
    setData?: (data: MemberResponse[]) => void;
    status?: 'featured' | 'most viewed' | 'most active';
    text?: string;  
    pending?: boolean;
}

export const ConnectionsItem: React.FC<ConnectionsItemProps> = ({
    data,
    setData,
    pending,
    status,
    text
}) => {
    const {acceptConnection, memberRequests} = useFetchProfileDaos();
    const assigneesState = usePopup<{
        member: IMember;
    }>();

    const handleAccept = () => {
        const oldData = [...memberRequests];
        setData?.([...memberRequests.filter(member => member.member_id !== data.member_id)])
        acceptConnection(data.member_id)
            .catch(() => {
                setData?.(oldData);
            });
    }

    return (
        <div className={css.root}>
            <div className={css.head}>
                <a href="/" target="_blank" rel="noreferrer" className={css.head_img}>
                    <img
                        className="img-cover"
                        src={data.profile_picture || '/img/icons/user-5.png'}
                        alt="dao"
                    />
                </a>

                <div className={css.head_content}>
                    {status && (
                        <p className={clsx(
                            css.head_status,
                            css['head_status_' + status.split(' ').join('_')]
                        )}>
                            {status === "featured" && <>🚀 <span>Featured</span></>}
                            {status === "most active" && <>⚡️ <span>Most Active</span></>}
                            {status === "most viewed" && <>👀 <span>Most Viewed</span></>}
                        </p>
                    )}
                    <a href="/" target="_blank" rel="noreferrer" className={css.head_name}>
                        {data.name || ''}
                    </a>
                    {data.open_for_opportunity && (
                        <button className={css.head_btn}>
                            <Sprite url="/img/sprite.svg#user-tick" />
                            <span>
                                Looking to Collaborate 
                            </span>
                        </button>
                    )}
                </div>
            </div>

            <div className={css.tags}>
                <DaoTags tags={data.skills} />
                
                {text && (
                    <div className={css.text}>
                        <sup>PERSONAL MESSAGE</sup>
                        <p>{text}</p>
                    </div>
                )}
            </div>

            <div className={css.footer}>
                <div className={css.footer_left}>
                    <p className={css.footer_name}>
                        Previous DAOs
                    </p>

                    <IconsList
                        className={css.footer_members}
                        values={data.dao_worked_profile_pictures || []}
                        length={data.dao_worked_count}
                        maxShow={4}
                        size={36}
                    />
                </div>

                {pending && (
                    <Button className={css.connectBtn} color="green" onClick={handleAccept}>
                        <span>Accept</span>
                    </Button>
                )}

                {!pending && (
                    <div className={css.footer_right}>
                        <button
                            className={css.footer_msgBtn}
                            onClick={() => assigneesState.open({
                                member: {
                                    member_id: data?.member_id!,
                                    username: data?.username!,
                                    profile_picture: data?.profile_picture,
                                    name: data?.name,
                                }
                            })}
                        >
                            <Sprite url="/img/sprite.svg#message" />
                        </button>

                        {/* <SettingsDropdown className={css.footer_settings}>
                            <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                            <SettingsDropdown.Item>Option 2</SettingsDropdown.Item>
                            <SettingsDropdown.Item>Option 3</SettingsDropdown.Item>
                        </SettingsDropdown> */}
                    </div>
                )}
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