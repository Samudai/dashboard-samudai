import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import { useObjectState } from 'hooks/use-object-state';
import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import css from './profile-featured-modal.module.scss';

interface ProfileFeaturedModalProps {

}

interface Inputs {
    link: string;
    about: string;
}

export const ProfileFeaturedModal: React.FC<ProfileFeaturedModalProps> = (props) => {
    const [state, setState] = useObjectState<Inputs>({
        link: '',
        about: '',
    });

    return (
        <Popup className={css.root}>
            <PopupTitle 
                icon="/img/icons/setup.png" 
                title="Featured Projects" 
            />

            <div className={css.spacer} />

            <PopupSubtitle 
                className={css.subtitle}
                text="Add Link to the Projects"
            />

            <Input 
                value={state.link}
                onChange={ev => setState({ link: ev.target.value })}
                placeholder="behance/dribbble/github"
            />

            <div className={css.spacer_less} />

            <PopupSubtitle 
                className={css.subtitle}
                text="Add About"
            />

            <TextArea 
                className={css.textarea}
                value={state.about}
                onChange={ev => setState({ about: ev.target.value })}
                placeholder="About the project"
            />

            <Button 
                className={css.submit_btn}
                color="orange"
            >
                <span>Done</span>
            </Button>
        </Popup>
    );
}