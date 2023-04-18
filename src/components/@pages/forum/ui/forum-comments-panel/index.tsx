import React from 'react';
import FileInput from 'ui/@form/FileInput/FileInput';
import TextArea from 'ui/@form/TextArea/TextArea';
import SendIcon from 'ui/SVG/SendIcon';
import { useCreateMessage } from '../../lib/hooks';
import { SmileIcon } from '../icons/smile-icon';
import css from './forum-comments-panel.module.scss';

interface ForumCommentsPanelProps {
    discussionId: string;
}

export const ForumCommentsPanel: React.FC<ForumCommentsPanelProps> = ({
    discussionId,
}) => {
    const {  
        text,
        setText,
        handleSend,
        handleFileLoad
    } = useCreateMessage(discussionId);

    const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
        ev.preventDefault();
        if(text.trim().length > 0) {
            handleSend();
        }
    }

    return (
        <form className={css.panel} onSubmit={onSubmit}>
            <TextArea 
                value={text}
                onChange={ev => setText(ev.target.value)}
                className={css.panel_input}
                placeholder="Add your comment"
            />
            <div className={css.panel_controls}>
                <FileInput 
                    className={css.panel_gifBtn}
                    accept='images/gif'
                    onChange={handleFileLoad}
                >
                    <img src="/img/icons/chat-file.svg" alt="icon" />
                </FileInput>

                {/* <button className={css.panel_smileBtn} type="button">
                    <SmileIcon />
                </button> */}

                <button className={css.panel_sendBtn} type="submit">
                    <SendIcon />
                    <span>Send</span>
                </button>
            </div>
        </form>
    );
}