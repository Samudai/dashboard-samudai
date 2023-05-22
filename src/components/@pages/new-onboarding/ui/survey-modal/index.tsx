import Popup from 'components/@popups/components/Popup/Popup';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import React from 'react';
import Select from 'ui/@form/Select/Select';
import css from './survey-modal.module.scss';

interface SurveyModalProps {

}

export const SurveyModal: React.FC<SurveyModalProps> = (props) => {
    return (
        <Popup className={css.root}>
            <div className={css.wrapper}>
                <PopupTitle 
                    icon="/img/icons/survey-smile.png"
                    title="It’s sad to see you go!"
                />

                <p className={css.text}>
                    Don’t leave us hanging. 
                    Please let us know 😳
                </p>

                <Select className={css.select} closeClickOuside>
                    <Select.Button className={css.select_button} arrow>
                        Select an Option
                    </Select.Button>
                    
                    <Select.List className={css.select_list}>
                        <Select.Item className={css.select_item}>Option 1</Select.Item>
                        <Select.Item className={css.select_item}>Option 2</Select.Item>
                        <Select.Item className={css.select_item}>Option 3</Select.Item>
                    </Select.List>
                </Select>

                <div className={css.controls}>
                    <button className={css.controls_backBtn}>
                        <span>Go back</span>
                    </button>

                    <button className={css.controls_submitBtn}>
                        <span>Submit</span>
                    </button>
                </div>
            </div>
        </Popup>
    );
}