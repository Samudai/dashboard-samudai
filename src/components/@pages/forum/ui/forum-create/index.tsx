import React from 'react';
import { useDiscussionCreate } from '../../lib/hooks';
import { ForumInvite } from '../forum-invite';
import { useObjectState } from 'hooks/use-object-state';
import usePopup from 'hooks/usePopup';
import Popup from 'components/@popups/components/Popup/Popup';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import PopupTitle from 'components/@popups/components/PopupTitle/PopupTitle';
import MultiSelect from 'components/multi-select';
import Button from 'ui/@buttons/Button/Button';
import Input from 'ui/@form/Input/Input';
import PlusIcon from 'ui/SVG/PlusIcon';
import css from './forum-create.module.scss';

interface IMember {
    member_id?: string;
    profile_picture?: string | null;
    username?: string;
    name?: string;
}

interface ForumCreateProps {
    edit?: Inputs;
    onClose: () => void;
    refetchDiscussions?: () => void;
}

interface Inputs {
    title: string;
    description: string;
    participants: IMember[];
    tags: { value: string; label: string }[];
}

export const ForumCreate: React.FC<ForumCreateProps> = ({ edit, onClose, refetchDiscussions }) => {
    const inviteModal = usePopup();
    const handleCreate = useDiscussionCreate(() => {
        refetchDiscussions?.();
        onClose();
    });

    const [state, setState] = useObjectState<Inputs>(
        edit
            ? {
                  title: edit.title,
                  description: edit.description,
                  participants: edit.participants,
                  tags: edit.tags,
              }
            : {
                  title: '',
                  description: '',
                  participants: [],
                  tags: [],
              }
    );

    const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
        ev.preventDefault();
        if (!edit) {
            handleCreate(state);
        } else {
            console.log('edit', state);
        }
    };

    return (
        <>
            <Popup className={css.create} onClose={onClose}>
                <PopupTitle
                    icon="/img/icons/write.png"
                    title={
                        edit ? (
                            <>
                                Post <strong>Editing</strong>
                            </>
                        ) : (
                            <>
                                Create <strong>New</strong> Discussion
                            </>
                        )
                    }
                />
                <form className={css.create_form} onSubmit={onSubmit}>
                    <Input
                        value={state.title}
                        onChange={(ev) => setState({ title: ev.target.value })}
                        className={css.create_input}
                        title="Title"
                    />
                    <Input
                        value={state.description}
                        onChange={(ev) => setState({ description: ev.target.value })}
                        className={css.create_input}
                        title="Description (Temporary)"
                    />
                    <div className={css.create_input}>
                        <div className={css.create_participants}>
                            <div className={css.create_participants_row}>
                                <p className={css.create_participants_title}>Participants</p>
                                <Button
                                    className={css.create_participants_addBtn}
                                    onClick={inviteModal.open}
                                >
                                    <PlusIcon />
                                    <span>Add</span>
                                </Button>
                            </div>
                            {state.participants && (
                                <div className={css.create_participants_list}>
                                    {state.participants.map((p) => (
                                        <img
                                            className={css.create_participants_item}
                                            src={p.profile_picture || '/img/icons/user-4.png'}
                                            alt="participants"
                                        />
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <MultiSelect
                        data={state.tags}
                        onChange={(tags) => setState({ tags })}
                        className={css.create_input}
                        title="Tags"
                        offerHints={[
                            'Design systems',
                            'UI Design',
                            'User Research',
                            'User Flow',
                            'Development',
                            'Managment',
                        ]}
                    />
                    <Button className={css.create_submitBtn} color="green" type="submit">
                        <span>{edit ? 'Save' : 'Post'}</span>
                    </Button>
                </form>
            </Popup>
            <PopupBox
                active={inviteModal.active}
                onClose={inviteModal.close}
                enableScrollOnActive
                children={
                    <ForumInvite
                        members={state.participants}
                        onMemberChange={(participants) => setState({ participants })}
                        onSubmit={inviteModal.close}
                        onClose={inviteModal.close}
                    />
                }
            />
        </>
    );
};
