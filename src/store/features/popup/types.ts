import { iEvent } from 'root/@types/iEvent';
import { DaoView } from 'store/features/dao/types'

export type DeleteViewType = {
  active: true;
  view: DaoView;
} | {
  active: false;
  view: null;
}

export type CreateEditEventType = {
  type: 'create' | 'edit' | null;
  data: iEvent | null;
  active: boolean;
}