import React, { useEffect, useState } from 'react';
import { useCreateMessage } from '../../lib/hooks';
import { SmileIcon } from '../icons/smile-icon';
import FileInput from 'ui/@form/FileInput/FileInput';
import TextArea from 'ui/@form/TextArea/TextArea';
import SendIcon from 'ui/SVG/SendIcon';
import css from './forum-comments-panel.module.scss';
import { MessageResponse } from '@samudai_xyz/gateway-consumer-types';
import { CloseIcon } from '../icons/close-icon';
import { getMemberId } from 'utils/utils';
import clsx from 'clsx';

interface ForumCommentsPanelProps {
    discussionId: string;
    replyMessage: MessageResponse | null;
    onCloseReply: () => void;
}

export const ForumCommentsPanel: React.FC<ForumCommentsPanelProps> = ({ discussionId, replyMessage, onCloseReply }) => {
    const [btnLoading, setBtnLoading] = useState<boolean>(false);

    const { text, setText, handleSend, handleFileLoad } = useCreateMessage(discussionId);

    const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
        ev.preventDefault();
        if (text.trim().length > 0) {
            setBtnLoading(true);
            await handleSend(replyMessage?.message_id).finally(() => setBtnLoading(false));
            setText('');
            onCloseReply();
        }
    };

    const handleKeyDown = (e: any) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (text.trim().length > 0) {
                handleSend(replyMessage?.message_id);
                setText('');
                onCloseReply();
            }
        } else if (e.key === 'Enter' && e.shiftKey) {
            return 13;
        }
    };

    return (
        <form className={css.panel} onSubmit={onSubmit} data-analytics-parent="comment_panel">
            {!!replyMessage && (
                <div className={css.reply_box}>
                    <p
                      className={css.msgText}
                      style={{ fontWeight: '700' }}
                    >
                        Replying to {' '}
                        <span style={{ color: '#B2FFC3' }}>
                            {replyMessage.sender_id === getMemberId()
                                ? 'You'
                                : replyMessage.sender?.name
                            }
                        </span>
                    </p>
                    <div className={css.reply_box__text}>
                        <p className={clsx(css.msgText, css.msgText_show)}>{replyMessage.content}</p>
                        <CloseIcon onClick={onCloseReply} />
                    </div>
                </div>
            )}
            <div className={css.input_box}>
                <TextArea
                    value={text}
                    onChange={(ev) => setText(ev.target.value)}
                    className={css.panel_input}
                    onKeyDown={handleKeyDown}
                    placeholder="Add your comment"
                    data-analytics-click="input_comment"
                />
                <div className={css.panel_controls}>
                    <FileInput
                        className={css.panel_gifBtn}
                        accept="images/gif"
                        onChange={handleFileLoad}
                        dataAnalyticsId="input_file"
                    >
                        <img src="/img/icons/chat-file.svg" alt="icon" />
                    </FileInput>

                    {/* <button className={css.panel_smileBtn} type="button">
                        <SmileIcon />
                    </button> */}

                    <button disabled={btnLoading} className={css.panel_sendBtn} type="submit" data-analytics-click="send">
                        <SendIcon />
                        <span>Send</span>
                    </button>
                </div>
            </div>
        </form>
    );
};
