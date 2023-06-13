import React from 'react';
import { useCreateMessage } from '../../lib/hooks';
import { SmileIcon } from '../icons/smile-icon';
import FileInput from 'ui/@form/FileInput/FileInput';
import TextArea from 'ui/@form/TextArea/TextArea';
import SendIcon from 'ui/SVG/SendIcon';
import css from './forum-comments-panel.module.scss';

interface ForumCommentsPanelProps {
    discussionId: string;
}

export const ForumCommentsPanel: React.FC<ForumCommentsPanelProps> = ({ discussionId }) => {
    const { text, setText, handleSend, handleFileLoad } = useCreateMessage(discussionId);

    const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
        ev.preventDefault();
        if (text.trim().length > 0) {
            handleSend();
        }
    };

    return (
        <form className={css.panel} onSubmit={onSubmit} data-analytics-parent="comment_panel">
            <TextArea
                value={text}
                onChange={(ev) => setText(ev.target.value)}
                className={css.panel_input}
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

                <button className={css.panel_sendBtn} type="submit" data-analytics-click="send">
                    <SendIcon />
                    <span>Send</span>
                </button>
            </div>
        </form>
    );
};
