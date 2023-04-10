import { PayloadAction } from '@reduxjs/toolkit';
import { MessageSliceState, Mode } from './state';
import { IFeeds } from '@pushprotocol/restapi';

const reducers = {
    setOpenMessagePopup: (state: MessageSliceState, { payload }: PayloadAction<boolean>) => {
        state.openMessagePopup = payload;
    },
    setMode: (state: MessageSliceState, { payload }: PayloadAction<Mode>) => {
        state.mode = payload;
    },
    setActiveChat: (state: MessageSliceState, { payload }: PayloadAction<IFeeds>) => {
        state.activeChat = payload;
    },
};

export default reducers;
