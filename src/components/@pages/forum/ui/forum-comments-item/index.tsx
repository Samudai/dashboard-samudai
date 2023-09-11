import React, { useEffect, useMemo, useState } from 'react';
import { AccessEnums, MessageResponse } from '@samudai_xyz/gateway-consumer-types';
import dayjs from 'dayjs';
import LikeIcon from 'ui/SVG/LikeIcon';
import { previewFile } from 'utils/fileupload/fileupload';
import css from './forum-comments-item.module.scss';
import clsx from 'clsx';
import Tooltip from 'ui/@form/Tooltip/Tooltip';
import { ReplyIcon } from 'components/@pages/forum/ui/icons/reply-icon';
import { getMemberId } from 'utils/utils';
import SettingsDropdown from 'ui/SettingsDropdown/SettingsDropdown';
import { ChatMenuIcon } from 'components/@pages/forum/ui/icons/chat-menu-icon';
import { EditIcon, TrashIcon } from 'components/@pages/new-jobs/ui/icons';
import { TickIcon } from 'components/@pages/forum/ui/icons/tick-icon';
import { CloseIcon } from 'components/@pages/forum/ui/icons/close-icon';
import { useCreateMessage } from '../../lib/hooks';
import { toast } from 'utils/toast';
import TextArea from 'ui/@form/TextArea/TextArea';
import { useNavigate, useParams } from 'react-router-dom';
import PopupBox from 'components/@popups/components/PopupBox/PopupBox';
import usePopup from 'hooks/usePopup';
import { ConfirmationModal } from '../forum-comment-delete';
import { useTypedSelector } from 'hooks/useStore';
import { discussions } from 'store/features/discussion/slice';
import { selectAccessList } from 'store/features/common/slice';

interface ForumCommentsItemProps {
    data: MessageResponse;
    onReply: () => void;
}

export const ForumCommentsItem: React.FC<ForumCommentsItemProps> = ({ data, onReply }) => {
    const [imageUrl, setImageUrl] = useState('');
    const [isEdit, setIsEdit] = useState(false);
    const [editMessage, setEditMessage] = useState('');

    const { daoid } = useParams<{ daoid: string; discussionId: string }>();
    const navigate = useNavigate();
    const deleteModal = usePopup();
    const daoAccess = useTypedSelector(selectAccessList)?.[daoid!];
    const discussionItems = useTypedSelector(discussions);

    const { handleEditMessage: updateMessage, handleDeleteMessage: deleteMessage } = useCreateMessage(data.discussion_id);

    const access = useMemo(() => (
        daoAccess?.includes(AccessEnums.AccessType.MANAGE_DAO) ||
        discussionItems.find(d => d.discussion_id === data.discussion_id)?.created_by?.member_id === getMemberId()
    ), [daoAccess, discussionItems])

    useEffect(() => {
        if (!!data.attachment_link) {
            setImageUrl(data.attachment_link);
        }
    }, [data]);

    const me = data.sender?.member_id === getMemberId();

    const handleUpdateMessage = async () => {
        setIsEdit(false);
        setEditMessage('');
        if (editMessage.trim() === data.content) {
            return;
        }
        await updateMessage?.(data.message_id, editMessage)
            .catch(() => {
                toast('Failure', 5000, 'Error updating comment', '')();
            })
    }

    const handleDeleteMessage = async () => {
        await deleteMessage?.(data.message_id)
            .then(() => {
                toast('Failure', 5000, 'Succesfully deleted the comment', '')();
            })
            .catch(() => {
                toast('Failure', 5000, 'Error deleting comment', '')();
            })
    }


    const editMenu = useMemo(() => (
        <div className={css.menu}>
            <TickIcon
                onClick={handleUpdateMessage}
            />
            <CloseIcon
                onClick={() => {
                    setEditMessage('');
                    setIsEdit(false);
                }}
            />
        </div>
    ), [data, editMessage])

    return (
        <div className={css.comment}>
            {!!data.parent_message?.discussion_id && (
                <div className={css.reply_box}>
                    <p
                      className={css.msgText}
                      style={{ fontWeight: '700' }}
                    >
                        Replying to {' '}
                        <span>
                            {data.parent_message.sender.member_id === getMemberId()
                                ? 'You'
                                : data.parent_message.sender?.name
                            }
                        </span>
                        {' - '}
                    </p>
                    <div className={css.reply_box__text}>
                        <p className={clsx(css.msgText, css.msgText_show)}>{data.parent_message.content}</p>
                    </div>
                </div>
            )}
            <div className={css.comment_head}>
                <div className={css.comment_author} onClick={() => navigate(`/${data?.sender?.member_id}/profile`)}>
                    <img
                        src={data.sender?.profile_picture || '/img/icons/user-4.png'}
                        className="img-cover"
                        alt="user"
                    />
                    <span>{data.sender?.name || 'Unknown'}</span>
                </div>
                {data.updated_at ? (
                    <p className={css.comment_date}>Edited • {dayjs(data.updated_at).fromNow()}</p>
                ) : (
                    <p className={css.comment_date}>{dayjs(data.created_at).fromNow()}</p>
                )}
            </div>
            {data.type === 'text' && (
                <>
                    {!isEdit ? (
                        <p className={css.comment_content}>{data.content}</p>
                    ) : (
                        <div className={css.edit}>
                            <TextArea
                                className={css.edit_text}
                                value={editMessage}
                                onChange={(e) => setEditMessage(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        handleUpdateMessage();
                                    } else if (e.key === 'Enter' && e.shiftKey) {
                                        //give a new line on shift enter
                                        return 13;
                                    }
                                }}
                                autoFocus
                                onFocus={function(e) {
                                    var val = e.target.value;
                                    e.target.value = '';
                                    e.target.value = val;
                                }}
                            />
                            {editMenu}
                        </div>
                    )}
                </>
            )}  
            {data.type === 'file' && !!data.content && (
                <>
                    <a href={imageUrl} download={data.content} className={clsx(
                        css.comment_content,
                        css.comment_contentLink
                    )}>{data.content}</a>
                    <img className={css.comment_attachment} src={imageUrl} alt={data.content} />
                </>
            )}
            {!isEdit && (
                <div className={css.comment_controls}>
                    {/* <button className={css.comment_likeBtn}>
                        <LikeIcon />
                        <span>NN</span>
                    </button> */}
                    <div className={css.comment_menu}>
                        <Tooltip content='Reply'>
                            <ReplyIcon
                                id='chat-reply'
                                onClick={onReply}
                            />
                        </Tooltip>
                        {(me || access) && (
                            <SettingsDropdown className={css.settings} button={<ChatMenuIcon />}>
                                {data.type === 'text' && me && (
                                    <SettingsDropdown.Item
                                        className={css.settings_option}
                                        onClick={(e) => {
                                            setIsEdit(true);
                                            setEditMessage(data.content || '')
                                            e.stopPropagation();
                                        }}
                                    >
                                        <EditIcon />
                                        <span>Edit</span>
                                    </SettingsDropdown.Item>
                                )}
                                <SettingsDropdown.Item
                                    className={css.settings_option}
                                    onClick={(e) => {
                                        deleteModal.open()
                                        e.stopPropagation();
                                    }}
                                >
                                    <TrashIcon />
                                    <span>Delete</span>
                                </SettingsDropdown.Item>
                            </SettingsDropdown>
                        )}
                    </div>
                </div>
            )}
            <PopupBox active={deleteModal.active} onClose={deleteModal.close}>
                <ConfirmationModal
                    data={data}
                    onConfirm={handleDeleteMessage}
                    onClose={deleteModal.close}
                />
            </PopupBox>
        </div>
    );
};
