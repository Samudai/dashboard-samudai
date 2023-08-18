import React from 'react';
import clsx from 'clsx';
import { FileIcon } from 'components/@pages/forum/ui/icons/file-icon';
import FileInput from 'ui/@form/FileInput/FileInput';
import TextArea from 'ui/@form/TextArea/TextArea';
import styles from '../styles/ControlPanel.module.scss';

interface SendBirdInputProps {
    className?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onSend: () => void;
    onFileInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const SendBirdInput: React.FC<SendBirdInputProps> = ({
    className,
    value,
    onChange,
    onSend,
    onFileInputChange,
}) => {

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSend();
        } else if (e.key === 'Enter' && e.shiftKey) {
            //give a new line on shift enter
            return 13;
        }
    };
    return (
        <div className={clsx(styles.root, className)} data-analytics-parent="message_input">
            <TextArea
                className={styles.input}
                value={value}
                onChange={onChange}
                placeholder="Type message..."
                onKeyDown={handleKeyDown}
                data-analytics-click="message_input_box"
            />
            <div className={styles.control}>
                <button className={styles.controlItem} data-analytics-click="message_input_file">
                    <FileInput
                        onChange={(file, event) => onFileInputChange(event)}
                    >
                        <FileIcon />
                    </FileInput>
                </button>
                <button
                    className={clsx(styles.controlItem, styles.controlItemSend)}
                    onClick={onSend}
                    data-analytics-click="message_input_send"
                >
                    <img src="/img/icons/chat-send.svg" alt="icon" />
                </button>
            </div>
        </div>
    );
};

export default SendBirdInput;
