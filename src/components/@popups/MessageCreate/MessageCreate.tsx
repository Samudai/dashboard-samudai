import React, { useEffect, useState } from "react";
import useInput from "hooks/useInput";
import Button from "ui/@buttons/Button/Button";
import Input from "ui/@form/Input/Input";
import TextArea from "ui/@form/TextArea/TextArea";
import Popup from "../components/Popup/Popup";
import PopupSubtitle from "../components/PopupSubtitle/PopupSubtitle";
import PopupTitle from "../components/PopupTitle/PopupTitle";
import styles from './MessageCreate.module.scss';
import TabNavigation from "ui/TabNavigation/TabNavigation";
import useTabs from "hooks/useTabs";
import GroupCreateForm from "./GroupCreateForm";
import { useTypedSelector } from "hooks/useStore";
import { mode } from "store/features/messages/slice";
import { Mode } from "store/features/messages/state";

enum TabsEnum {
  PERSONAL = 'Personal',
  GROUP = 'Group',
};

interface MessageCreateProps {
    sendRequest: (walletAddress: string) => (content: string, type: 'Text' | 'Image' | 'File' | 'GIF') => Promise<void>;
    onClose?: () => void;
}

const MessageCreate: React.FC<MessageCreateProps> = ({ sendRequest, onClose }) => {
    const [ currTab, setCurrTab ] = useState(TabsEnum.PERSONAL);
    const [walletAddress, setWalletAddress] = useInput<HTMLInputElement>('');
    const [message, setMessage] = useInput<HTMLTextAreaElement>('');

    const currMode = useTypedSelector(mode);

    const handleSendRequest = () => {
        sendRequest(walletAddress)(message, 'Text').then(() => onClose?.());
    }

    const createForm = (
        <>
            <Input
                value={walletAddress}
                className={styles.inputTitle}
                placeholder="Wallet Address"
                onChange={setWalletAddress}
            />
            <>
                <PopupSubtitle className={styles.subtitle} text="Message" />
                <TextArea
                    placeholder="Type your message."
                    className={styles.textArea}
                    value={message}
                    onChange={setMessage}
                    />
            </>
            <Button color="orange" className={styles.submit} type="submit" onClick={handleSendRequest}>
                <span>Send Request</span>
            </Button>
        </>
    );

    if (currMode === Mode.EDIT) {
        return (
            <Popup className={styles.root}>
                <PopupTitle
                    icon="/img/icons/write.png"
                    className={styles.mainTitle}
                    title={
                        <>
                            Edit Group Info
                        </>
                    }
                />
                <GroupCreateForm />
            </Popup>
        );
    }

    return (
        <Popup className={styles.root}>
            <PopupTitle
                icon="/img/icons/line-star.png"
                className={styles.mainTitle}
                title={
                    <>
                        Create <strong>New</strong> Message Request
                    </>
                }
            />
            <div className={styles.headerTabs}>
                <TabNavigation className={styles.tabs}>
                    {Object.values(TabsEnum).map((tab) => (
                        <TabNavigation.Button
                            key={tab}
                            active={currTab === tab}
                            onClick={() => setCurrTab(tab)}
                        >
                            <span>{tab}</span>
                        </TabNavigation.Button>
                    ))}
                </TabNavigation>
            </div>
            {
                currTab === TabsEnum.PERSONAL ? createForm : <GroupCreateForm />
            }
        </Popup>
    );
}

export default MessageCreate;