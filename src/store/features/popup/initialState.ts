import { iEvent } from 'types/iEvent';

const createEditEvent: {
  type: 'create' | 'edit' | 'none';
  data: iEvent | null;
} = {
  type: 'none',
  data: null,
};

const initialState = {
  isAddWidget: false,
  newProject: false,
  activity: false,
  projectInvite: false,
  discordRole: false,
  createEditEvent,
};

export default initialState;
