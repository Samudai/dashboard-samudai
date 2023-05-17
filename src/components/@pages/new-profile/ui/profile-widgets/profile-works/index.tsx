import { useProfile } from 'components/@pages/new-profile';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import Sprite from 'components/sprite';
import usePopup from 'hooks/usePopup';
import UserSkill from 'ui/UserSkill/UserSkill';
import { BlockTitleSkeleton } from '../../profile-skeleton';
import { ProfileWorksModal } from '../profile-works-modal';
import css from './profile-works.module.scss';

const mockItems = ["Investment", "Marketing", "Videography", "Podcasting"];

export const ProfileWorks = () => {
    const { userData, loading } = useProfile();
    const worksModal = usePopup();

    if (loading) {
        return <BlockTitleSkeleton />;
    }

    return (
        <div className={css.works}>
            <h3 className={css.title}>Open to Work</h3>

            <div className={css.content}>
                <ul className={css.list}>
                    {(mockItems).map((item) => (
                        <li className={css.list_item} key={item}>
                            <UserSkill 
                                skill={item} 
                                hideCross 
                            />
                        </li>
                    ))}
                    <li className={css.list_item}>
                        <button 
                            className={css.addBtn}
                            onClick={worksModal.open}
                        >
                            <Sprite url="/img/sprite.svg#plus" />
                            <span>Add more</span>
                        </button>
                    </li>
                </ul>
            </div>

            <PopupBox 
                active={worksModal.active}
                onClose={worksModal.close}
                children={
                    <ProfileWorksModal 
                        data={mockItems}
                        onUpdate={() => {}}
                    />
                }
            />
        </div>
    );
}