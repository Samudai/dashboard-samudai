import Popup from 'components/@popups/components/Popup/Popup';
import PopupSubtitle from 'components/@popups/components/PopupSubtitle/PopupSubtitle';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import { useObjectState } from 'hooks/use-object-state';
import React from 'react';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import TextArea from 'ui/@form/TextArea/TextArea';
import css from './profile-featured-modal.module.scss';
import { FeaturedProjects } from '@samudai_xyz/gateway-consumer-types';
import { useUpdateFeaturedProjectsMutation } from 'store/services/userProfile/userProfile';
import { updateFeaturedProjectsRequest } from 'store/services/userProfile/model';
import { getMemberId } from 'utils/utils';
import { toast } from 'utils/toast';

interface ProfileFeaturedModalProps {
    data: FeaturedProjects[];
    onClose?: () => void;
    callback?: (data: FeaturedProjects[]) => void;
}

interface Inputs {
    link: string;
    about: string;
}

export const ProfileFeaturedModal: React.FC<ProfileFeaturedModalProps> = ({
    data, onClose, callback
}) => {
    const [state, setState] = useObjectState<Inputs>({
        link: '',
        about: '',
    });

    const [updateFeaturedProjects] = useUpdateFeaturedProjectsMutation();

    const handleSubmit = async () => {
        if (!state.link) {
            return toast('Attention', 5000, 'Please add link to the project', '')();
        }
        if (!state.about) {
            return toast('Attention', 5000, 'Please add about the project', '')();
        }

        const newData = [...data, {url: state.link, about: state.about}];
        const payload: updateFeaturedProjectsRequest = {
            member_id: getMemberId(),
            featured_projects: newData
        }

        await updateFeaturedProjects(payload)
            .unwrap()
            .then(() => {
                toast('Success', 5000, 'Featured projects successfully updated', '')();
                callback?.(newData);
                onClose?.()
            })
            .catch(() => {
                toast('Failure', 5000, 'Failed to update featured projects', '')();
            })
    }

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
                onClick={handleSubmit}
            >
                <span>Done</span>
            </Button>
        </Popup>
    );
}