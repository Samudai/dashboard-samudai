import { IFeeds } from "@pushprotocol/restapi";

export enum Mode {
    EDIT = 'Edit',
    CREATE = 'Create',
}

export interface MessageSliceState {
    openMessagePopup: boolean,
    mode: Mode,
    activeChat?: IFeeds,
};

export const initialState: MessageSliceState = {
    openMessagePopup: false,
    mode: Mode.CREATE,
};
