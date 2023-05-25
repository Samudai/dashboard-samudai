import React from 'react';
import PorfolioLinks, { FormDataLinksType } from 'components/@pages/profile/popups/PorfolioLinks';
import ProfilePicture from 'components/@pages/profile/popups/ProfilePicture';
import { SettingsPoc } from 'components/@pages/settings';
import MultiSelect from 'components/multi-select';
import { useObjectState } from 'hooks/use-object-state';
import TextArea from 'ui/@form/TextArea/TextArea';
import Switch from 'ui/Switch/Switch';
import { IMember } from 'utils/types/User';
import css from './profile.module.scss';
import { InputEditable } from 'ui/@form/input-editable';

const getDefaultLinks = () => ({
    twitter: '',
    behance: '',
    dribbble: '',
    mirror: '',
    fiverr: '',
    linkedIn: '',
    github: '',
});

interface Inputs {
    bio: string;
    member_application: string;
    poc: IMember | null;
    open_to_collaborate: boolean;
    works: { value: string; label: string; }[];
    links: ReturnType<typeof getDefaultLinks>;
}
 
const Profile: React.FC = () => {
    const [state, setState] = useObjectState<Inputs>({
        bio: '',
        member_application: '',
        poc: null,
        open_to_collaborate: true,
        works: [],
        links: getDefaultLinks(),
    });

    const handleLinks = (name: keyof FormDataLinksType) => {
        return (value: string) => {
            setState({ ...state, links: { ...state.links, [name]: value } });
        };
    };

    return (
        <div className={css.root}>

            <div className={css.wrapper}>

                <div className={css.item}>
                    <ProfilePicture
                        title="Profile picture"
                        className={css.avatar}
                        avatar={null}
                        onChange={() => {}}
                        handleNFT={() => {}}
                    />
                </div>

                <div className={css.item}>
                    <h3 className={css.title}>BIO</h3>
                    
                    <TextArea
                        placeholder="BIO"
                        value={state.bio}
                        onChange={ev => setState({ bio: ev.target.value })}
                        className={css.textarea}
                    />
                </div>

                <div className={css.item}>
                    <h3 className={css.title}>New Member Application</h3>

                    <InputEditable 
                        input={state.member_application}
                        onChange={member_application => setState({ member_application })}
                        placeholder="Link"
                    />
                </div>

                <div className={css.item}>
                    <PorfolioLinks
                        className={css.portfolioLinks}
                        links={state.links}
                        filledLinks={{} as any}
                        onChange={handleLinks}
                    />
                </div>

                <div className={css.item}>
                    <h3 className={css.title}>Add POC for DAO</h3>

                    <SettingsPoc 
                        value={state.poc}
                        onChange={poc => setState({ poc })}
                    />
                </div>

                <div className={css.item}>
                    <div className={css.openFor}>
                        <h3 className={css.openFor_title}>
                            Open for Jobs
                        </h3>
                        <Switch 
                            className={css.openFor_switch}
                            active 
                        />
                    </div>
                </div>

                <div className={css.item}>
                    <h3 className={css.title}>Type of work</h3>

                    <MultiSelect 
                        data={state.works}
                        onChange={works => setState({ works })}
                        addLabel="Add Tag"
                    />
                </div>

            </div>

        </div>
    );
}

export default Profile;