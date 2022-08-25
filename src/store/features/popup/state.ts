import { CreateEditEventType, DeleteViewType } from './types';

const initialState = {
  isAddWidget: false,
  newProject: false,
  activity: false,
  projectInvite: false,
  discordRole: false,
  proposals: false,
  addProvider: false,
  addWallet: false,
  eventInfo: false,
  events: false,
  eventCreate: false,
  clanAddMember: false,
  createEditEvent: {
    active: false,
    data: null,
    type: null
  } as CreateEditEventType,
  deleteView: {
    active: false,
    view: null,
  } as DeleteViewType,
};

export default initialState;
