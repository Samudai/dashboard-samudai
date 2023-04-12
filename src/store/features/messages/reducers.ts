import { PayloadAction } from '@reduxjs/toolkit';
import { IFeedsNew, MessageSliceState, Mode } from './state';

const reducers = {
    setOpenMessagePopup: (state: MessageSliceState, { payload }: PayloadAction<boolean>) => {
        state.openMessagePopup = payload;
    },
    setMode: (state: MessageSliceState, { payload }: PayloadAction<Mode>) => {
        state.mode = payload;
    },
    setActiveChat: (state: MessageSliceState, { payload }: PayloadAction<IFeedsNew>) => {
        state.activeChat = payload;
    },
    setReloadChats: (state: MessageSliceState, { payload }: PayloadAction<boolean>) => {
        state.reloadChats = payload;
    },
};

export default reducers;
