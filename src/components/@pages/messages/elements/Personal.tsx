import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import * as PushAPI from '@pushprotocol/restapi';
import { ENV } from '@pushprotocol/restapi/src/lib/constants';
import { DiscussionEnums } from '@samudai_xyz/gateway-consumer-types';
import { MessageResponse } from '@samudai_xyz/gateway-consumer-types/dist/types';
import clsx from 'clsx';
import dayjs from 'dayjs';
import {
  changeChatKey,
  changeChatUser,
  selectChatKey,
  selectChats,
  setChats,
} from 'store/features/chats/slice';
import { selectAccount, selectProvider } from 'store/features/common/slice';
import useInput from 'hooks/useInput';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import Message from 'components/chat/elements/ChatMessage';
import ColorPalette from 'components/chat/elements/ColorPalette';
import { HatAvatar, HatTitle } from 'components/chat/elements/Components';
import Content from 'components/chat/elements/Content';
import ControlPanel from 'components/chat/elements/ControlPanel';
import Hat from 'components/chat/elements/Hat';
import { ChatData } from 'components/chat/elements/Item';
import Settings from 'components/chat/elements/Settings';
import Sidebar from 'components/chat/elements/Sidebar';
import Workspace from 'components/chat/elements/Workspace';
import Button from 'ui/@buttons/Button/Button';
import ArrowLeftIcon from 'ui/SVG/ArrowLeftIcon';
import PlusIcon from 'ui/SVG/PlusIcon';
import { initializePush } from '../chatUtils';
import { data as messagesData } from '../temp_data';
import Attachments from './Attachments';
import styles from '../styles/Personal.module.scss';

const data = [
  {
    id: '1',
    link: 'alenawilliams01',
    name: 'Alena Williams',
    verified: true,
    img: '/img/icons/user-1.png',
    time: Date.now() - 1000 * 600,
    messages: 99,
  },
  {
    id: '2',
    link: 'alenawilliams02',
    name: 'Alena Williams',
    verified: true,
    img: '/img/icons/user-2.png',
    time: Date.now() - 1000 * 750,
    messages: 129,
  },
  {
    id: '3',
    link: 'alenawilliams03',
    name: 'Alena Williams',
    verified: true,
    img: '/img/icons/user-1.png',
    time: Date.now() - 1000 * 100,
    messages: 12,
  },
];

const Tabs = {
  Conversations: 'Conversations',
  Requests: 'Requests',
};

const Personal: React.FC = (props) => {
  const [activeChat, setActiveChat] = useState<PushAPI.IFeeds | null>(null);
  const [value, setValue, _, clearValue] = useInput<HTMLTextAreaElement>('');
  const [search, setSearch] = useState<string>('');
  const [activeTab, setActiveTab] = useState<string>(Tabs.Conversations);
  const [isAttachments, setAttachments] = useState<boolean>(false);
  const [isPalette, setPalette] = useState<boolean>(false);
  const listRef = useRef<HTMLUListElement>(null);
  const chatList = useTypedSelector(selectChats);
  const chatKey = useTypedSelector(selectChatKey);
  const [decryptedKey, setDecryptedKey] = useState<string>('' as string);
  const provider = useTypedSelector(selectProvider);
  const dispatch = useTypedDispatch();
  const account = useTypedSelector(selectAccount);
  const [chatData, setChatData] = useState<ChatData[]>([] as ChatData[]);
  const [chatHistory, setChatHistory] = useState<PushAPI.IMessageIPFS[]>(
    [] as PushAPI.IMessageIPFS[]
  );
  const [activeMessages, setActiveMessages] = useState<MessageResponse[]>(
    [] as MessageResponse[]
  );

  // const chatEnv = process.env.REACT_APP_ENV !== 'production' ? ENV.STAGING : ENV.PROD;
  const chatEnv = ENV?.PROD;
  const _signer = provider?.getSigner();

  const decryptKey = async (user: PushAPI.IUser): Promise<string> => {
    const decryptedPvtKey = await PushAPI.chat.decryptPGPKey({
      encryptedPGPPrivateKey: user.encryptedPrivateKey,
      signer: _signer,
    });
    // console.log(decryptedPvtKey);
    dispatch(changeChatKey({ chatKey: decryptedPvtKey }));
    setDecryptedKey(decryptedPvtKey);
    return decryptedPvtKey;
  };

  const prepareChatData = (chats: PushAPI.IFeeds[]): ChatData[] => {
    const dataInFormat = chats.map((chatItem) => {
      const data = {
        id: chatItem.threadhash || '',
        name: chatItem.wallets
          ? chatItem.wallets
          : chatItem?.groupInformation?.groupName || '',
        time: chatItem.intentTimestamp.valueOf(),
        original: chatItem,
      };
      return data;
    });
    return dataInFormat;
  };

  useEffect(() => {
    // const pushInit = async () => {
    //   const user = await PushAPI.user.get({
    //     account: `eip155:${account!}`,
    //     env: chatEnv,
    //   });
    //   if (!user) {
    //     await PushAPI.user.create({
    //       account: account!,
    //       env: chatEnv,
    //     });
    //     console.log('push init');
    //   }
    //   console.log('push user', user);
    //   dispatch(changeChatUser({ chatUser: user }));

    //   let decryptedPvtKey = chatKey || '';
    //   if (!chatKey) {
    //     decryptedPvtKey = await decryptKey(user);
    //     // console.log('key', decryptedPvtKey);
    //   }

    //   if (decryptedPvtKey) {
    //     console.log(account);
    //     const chats = await PushAPI.chat.chats({
    //       account: `eip155:${account!}`,
    //       toDecrypt: true,
    //       pgpPrivateKey: decryptedPvtKey,
    //       env: chatEnv,
    //     });

    //     // const chatsRequests = await PushAPI.chat.requests({
    //     //   account: `eip155:${account}`,
    //     //   toDecrypt: true,
    //     //   pgpPrivateKey: decryptedPvtKey,
    //     //   env: chatEnv,
    //     // });

    //     // console.log('chatsRequests', chatsRequests);
    //     dispatch(setChats({ chats: [...chats] }));

    //     const chatDataInFormat = prepareChatData(chats);
    //     setChatData([...chatDataInFormat] || []);
    //   }
    // };
    
    (async () => {
      const chats = await initializePush(account!, chatEnv, chatKey, dispatch);

      const chatDataInFormat = prepareChatData(chats || []);
      setChatData([...chatDataInFormat] || []);
    })();
  }, []);

  const sendMessage = async (content: string) => {
    // console.log(content);

    try {
      const response = await PushAPI.chat.send({
        messageContent: content,
        messageType: 'Text', // can be "Text" | "Image" | "File" | "GIF"
        receiverAddress: `${activeChat?.wallets}`,
        signer: _signer,
        pgpPrivateKey: chatKey,
      });
      response.messageContent = content;
      const messageList = convertMessageToType([response]);
      setActiveMessages([...activeMessages, ...messageList]);
    } catch (e) {
      console.log(e);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    const list = listRef.current;
    if (list) {
      list.scrollTop = list.scrollHeight;
    }
  }, []);

  useEffect(() => {
    const fn = async () => {
      console.log('chatHistory check', activeChat);
      if (chatKey) {
        const chatHistory = await PushAPI.chat.history({
          threadhash: activeChat?.threadhash!,
          account: `eip155:${account!}`,
          toDecrypt: true,
          limit: 30,
          pgpPrivateKey: chatKey,
        });
        console.log('chatHistory', chatHistory);
        const messageList = convertMessageToType(chatHistory);
        setActiveMessages(messageList);
      }
    };
    fn();
  }, [activeChat]);

  const convertMessageToType = (chatHistory: PushAPI.IMessageIPFS[]) => {
    const messageArr: MessageResponse[] = [];
    chatHistory.reverse();
    chatHistory.forEach((message) => {
      const messageObj: any = {
        message_id: message.signature,
        discussion_id: '',
        type:
          message.messageType === 'Text'
            ? DiscussionEnums.MessageType.TEXT
            : message.messageType === 'Image'
            ? DiscussionEnums.MessageType.FILE
            : message.messageType === 'GIF'
            ? 'gif'
            : DiscussionEnums.MessageType.TEXT,
        sender_id: message.fromCAIP10,
        content: message.messageContent,
        created_at: message.timestamp
          ? new Date(message.timestamp!).toUTCString()
          : new Date().toUTCString(),
      };
      messageArr.push(messageObj);
    });
    return messageArr;
  };

  return (
    <div className={clsx(styles.chat, activeChat !== null && styles.chat_active)}>
      {activeChat && (
        <button className={styles.allMessagesBtn} onClick={() => setActiveChat(null)}>
          <ArrowLeftIcon />
          <span>All Messages</span>
        </button>
      )}
      <Sidebar
        title="All Messages"
        className={styles.sidebar}
        classNameHead={styles.sidebarHead}
        searchProps={{
          placeholder: 'Search chat',
          value: search,
          onChange: handleSearchChange,
        }}
        controls={
          <React.Fragment>
            <Button color="green" className={styles.createNewBtn}>
              <PlusIcon />
              <span>Create New</span>
            </Button>
            <div className={styles.sidebarControls}>
              {Object.values(Tabs).map((tab) => (
                <button
                  onClick={() => setActiveTab(tab)}
                  className={styles.sidebarControlsBtn}
                  data-active={tab === activeTab}
                  key={tab}
                >
                  {tab}
                </button>
              ))}
            </div>
          </React.Fragment>
        }
      >
        {chatData &&
          chatData
            .sort(
              (i1, i2) =>
                new Date(i2.original!.intentTimestamp).valueOf() -
                new Date(i1.original!.intentTimestamp).valueOf()
            )
            .map((item) => (
              <Sidebar.Item
                type={item?.original?.wallets ? 'person' : 'clan'}
                key={item?.original?.threadhash}
                data={item}
                onClick={() => setActiveChat(item.original!)}
              />
            ))}
      </Sidebar>
      <Content className={styles.content}>
        {isAttachments && <Attachments onClickBack={() => setAttachments(false)} />}
        {!isAttachments && (
          <React.Fragment>
            <Hat className={styles.hat}>
              <div className={styles.hatLeft}>
                <HatAvatar img="/img/icons/user-1.png" />
                <HatTitle
                  text={activeChat ? `${activeChat?.wallets}` : ''}
                  className={styles.hatTitle}
                />
              </div>
              <Settings>
                <Settings.Item
                  icon="/img/icons/off-notifications.svg"
                  title="Turn off notifications"
                />
                <Settings.Item
                  icon="/img/icons/change-colors.svg"
                  title="Change colors"
                  onClick={() => setPalette(!isPalette)}
                  popup={isPalette && <ColorPalette onClose={() => setPalette(false)} />}
                />
                <Settings.Item
                  icon="/img/icons/view-attachments.svg"
                  title="View Attachments"
                  onClick={() => setAttachments(true)}
                />
                <Settings.Item
                  icon="/img/icons/delete-history.svg"
                  title="Delete history"
                />
              </Settings>
            </Hat>
            <Workspace className={styles.workspace}>
              <ul className={clsx(styles.messages, 'orange-scrollbar')} ref={listRef}>
                {activeMessages &&
                  activeMessages.map((message, id, arr) => (
                    <Message
                      showAvatar
                      key={id}
                      me={message.sender_id === `eip155:${account}`}
                      data={message}
                    />
                  ))}
              </ul>
              <ControlPanel
                className={styles.panel}
                value={value}
                onChange={setValue}
                onSend={sendMessage}
                clear={clearValue}
              />
            </Workspace>
          </React.Fragment>
        )}
      </Content>
    </div>
  );
};

export default Personal;
