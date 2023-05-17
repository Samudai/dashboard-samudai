import { BlockTitleSkeleton } from '../../profile-skeleton';
import usePopup from 'hooks/usePopup';
import { useProfile } from 'components/@pages/new-profile/providers';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import SkillsAdd from 'components/@signup/ProfileSetup/steps/SetupSkills/SkillsAdd';
import Sprite from 'components/sprite';
import UserSkill from 'ui/UserSkill/UserSkill';
import css from './profile-skills.module.scss';

export const ProfileSkills = () => {
    const { userData, loading, updateData, isMyProfile } = useProfile();
    const skillsModal = usePopup();

    const handleUpdate = (skills: string[]) => {
        if (!userData) return;

        updateData({
            ...userData,
            member: {
                ...userData.member,
                skills,
            },
        });
    };

    if (loading) {
        return <BlockTitleSkeleton />;
    }

    return (
        <div className={css.block}>
            <h3 className={css.title}>Skills / Tech Stack</h3>

            <div className={css.content}>
                <ul className={css.skills}>
                    {(userData?.member.skills || []).map((skill) => (
                        <li className={css.skills_item} key={skill}>
                            <UserSkill skill={skill} hideCross />
                        </li>
                    ))}
                    {isMyProfile && (
                        <li className={css.skills_item}>
                            <button className={css.addBtn} onClick={skillsModal.open}>
                                <Sprite url="/img/sprite.svg#plus" />
                                <span>Add tech stack</span>
                            </button>
                        </li>
                    )}
                </ul>
            </div>

            <PopupBox
                active={skillsModal.active}
                onClose={skillsModal.close}
                children={
                    <SkillsAdd
                        data={userData?.member.skills}
                        onClose={skillsModal.close}
                        changeSkills={handleUpdate}
                    />
                }
            />
        </div>
    );
};
