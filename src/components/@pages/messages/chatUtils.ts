import { Dispatch, useState } from 'react';
import * as PushAPI from '@pushprotocol/restapi';
import { ENV } from '@pushprotocol/restapi/src/lib/constants';
import {
  NotificationPartialData,
  NotificationsEnums,
} from '@samudai_xyz/gateway-consumer-types';
import {
  changeChatKey,
  changeChatUser,
  selectChatKey,
  setChats,
} from 'store/features/chats/slice';
import { selectAccount, selectProvider, selectSocket } from 'store/features/common/slice';
import store from 'store/store';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';

const account = store.getState().commonReducer.account;
const provider = store.getState().commonReducer.provider;
const _signer = provider?.getSigner();
const chatEnv = ENV?.PROD;

export const sendMessage = async (
  content: string,
  activeChat: PushAPI.IFeeds,
  chatKey: string
) => {
  const response = await PushAPI.chat.send({
    messageContent: content,
    messageType: 'Text', // can be "Text" | "Image" | "File" | "GIF"
    receiverAddress: `${activeChat?.wallets}`,
    signer: _signer,
    pgpPrivateKey: chatKey,
  });

  return response;
};

export const decryptKey = async (user: PushAPI.IUser, dispatch: any): Promise<string> => {
  const decryptedPvtKey = await PushAPI.chat.decryptPGPKey({
    encryptedPGPPrivateKey: user.encryptedPrivateKey,
    signer: _signer,
  });
  // console.log(decryptedPvtKey);
  dispatch(changeChatKey({ chatKey: decryptedPvtKey }));
  return decryptedPvtKey;
};

export const initializePush = async (
  account: string,
  chatEnv: ENV,
  chatKey: string | undefined,
  dispatch: any
) => {
  const user = await PushAPI.user.get({
    account: `eip155:${account}`,
    env: chatEnv,
  });

  // For creating a new user if unable to fetch user from SDK
  if (!user) {
    await PushAPI.user.create({
      account,
      env: chatEnv,
    });
    console.log('push init');
  }
  console.log('push user', user);
  dispatch(changeChatUser({ chatUser: user }));

  let decryptedPvtKey = chatKey || '';
  if (!chatKey) {
    decryptedPvtKey = await decryptKey(user, dispatch);
    // console.log('key', decryptedPvtKey);
  }

  if (decryptedPvtKey) {
    console.log(account);
    const chats = await PushAPI.chat.chats({
      account: `eip155:${account}`,
      toDecrypt: true,
      pgpPrivateKey: decryptedPvtKey,
      env: chatEnv,
    });

    const chatsRequests = await PushAPI.chat.requests({
      account: `eip155:${account}`,
      toDecrypt: true,
      pgpPrivateKey: decryptedPvtKey,
      env: chatEnv,
    });

    console.log('chatsRequests', chatsRequests);
    dispatch(setChats({ chats: [...chats] }));

    return chats;
  }
};
