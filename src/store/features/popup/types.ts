import { IEvent } from 'root/@types/Event';
import { IView } from 'types/DAO'

export type DeleteViewType = {
  active: true;
  view: IView;
} | {
  active: false;
  view: null;
}

export type CreateEditEventType = {
  type: 'create' | 'edit' | null;
  data: IEvent | null;
  active: boolean;
}