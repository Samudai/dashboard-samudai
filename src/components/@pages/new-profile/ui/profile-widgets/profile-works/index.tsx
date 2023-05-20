import { BlockTitleSkeleton } from '../../profile-skeleton';
import { ProfileWorksModal } from '../profile-works-modal';
import usePopup from 'hooks/usePopup';
import { useProfile } from 'components/@pages/new-profile';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Sprite from 'components/sprite';
import UserSkill from 'ui/UserSkill/UserSkill';
import css from './profile-works.module.scss';

export const ProfileWorks = () => {
    const { userData, loading, isMyProfile, updateData } = useProfile();
    const worksModal = usePopup();

    const handleUpdate = (tags: string[]) => {
        if (!userData) return;

        updateData({
            ...userData,
            member: {
                ...userData.member,
                domain_tags_for_work: tags,
            },
        });
    };

    if (loading) {
        return <BlockTitleSkeleton />;
    }

    return (
        <div className={css.works}>
            <h3 className={css.title}>Open to Work</h3>

            <div className={css.content}>
                <ul className={css.list}>
                    {userData?.member.domain_tags_for_work?.map((item) => (
                        <li className={css.list_item} key={item}>
                            <UserSkill skill={item} hideCross />
                        </li>
                    ))}
                    {isMyProfile && (
                        <li className={css.list_item}>
                            <button className={css.addBtn} onClick={worksModal.open}>
                                <Sprite url="/img/sprite.svg#plus" />
                                <span>Add more</span>
                            </button>
                        </li>
                    )}
                </ul>
            </div>

            <PopupBox
                active={worksModal.active}
                onClose={worksModal.close}
                children={
                    <ProfileWorksModal
                        data={userData?.member.domain_tags_for_work || []}
                        onUpdate={handleUpdate}
                        onClose={worksModal.close}
                    />
                }
            />
        </div>
    );
};
