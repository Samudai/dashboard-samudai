
import React, { useState } from 'react';
import Button from 'ui/@buttons/Button/Button';
import CloseButton from 'ui/@buttons/Close/Close';
import TextArea from 'ui/@form/TextArea/TextArea';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import PlusIcon from 'ui/SVG/PlusIcon';
import css from './creator.module.scss';

interface CreatorProps {
    onSubmit?: (columnId: string) => void;
}

export const Creator: React.FC<CreatorProps> = ({ onSubmit }) => {
    const [inputValue, setInputValue] = useState('');
    const [isCreate, setIsCreate] = useState(false);

    return (
        <div className={css.creator}>
            {!isCreate && (
                <button 
                    className={css.creator_createBtn}
                    onClick={setIsCreate.bind(null, true)}
                >
                    <PlusIcon />
                    <span>Add Card</span>
                </button>
            )}
            {isCreate && (
                <>
                    <TextArea 
                        className={css.creator_textarea}
                        value={inputValue}
                        onChange={(ev) => setInputValue(ev.target.value)}
                        placeholder="Enter a title for this card..."
                    />
                    <div className={css.creator_controls}>
                        <Button className={css.creator_submitBtn} color="orange">
                            <span>Add Card</span>
                        </Button>

                        <CloseButton 
                            className={css.creator_cancelBtn}
                            onClick={setIsCreate.bind(null, false)}
                        />

                        <SettingsDropdown className={css.creator_settingsBtn}>
                            <SettingsDropdown.Item>Option 1</SettingsDropdown.Item>
                            <SettingsDropdown.Item>Option 2</SettingsDropdown.Item>
                            <SettingsDropdown.Item>Option 3</SettingsDropdown.Item>
                        </SettingsDropdown>
                    </div>
                </>
            )}
        </div>
    );
}