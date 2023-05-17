import React, { useState } from 'react';
import useInput from 'hooks/useInput';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import SetupSkillsSelected from 'components/@signup/ProfileSetup/steps/SetupSkills/elements/SetupSkillsSelected';
import Button from 'ui/@buttons/Button/Button';
import TextArea from 'ui/@form/TextArea/TextArea';
import css from './profile-works-modal.module.scss';

interface ProfileWorksModalProps {
    data: string[];
    onUpdate: (works: string[]) => void;
}

export const ProfileWorksModal: React.FC<ProfileWorksModalProps> = ({ data, onUpdate }) => {
    const [link, setLink, _, clearlink] = useInput<HTMLTextAreaElement>('');
    const [works, setWorks] = useState<string[]>(data || []);

    return (
        <Popup className={css.works}>
            <PopupTitle icon="/img/icons/setup.png" title="Open to Work" />
            <PopupSubtitle text="Select relevant roles" className={css.subtitle} />
            <SetupSkillsSelected skills={works} onRemoveSkill={() => {}} />
            <PopupSubtitle text="Add new roles" className={css.subtitle} />
            <TextArea
                placeholder="Type text..."
                className={css.textarea}
                value={link}
                onChange={setLink}
                onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                        event.preventDefault();
                        if (link.trim() === '') return;
                        // to do something
                        clearlink();
                    }
                }}
            />
            <Button color="green" className={css.postBtn} onClick={() => {}}>
                <span>Done</span>
            </Button>
        </Popup>
    );
};
