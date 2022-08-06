import layout from 'root/layouts/admin/layout';
import { DaoView } from './types';

// Remove in prod (and from initial state).
// It will fetch from database
const initialView: DaoView = {
  id: 1,
  is_private: false,
  name: "View 1",
  widgets: layout
}

const initialState = {
  activeViewId: 1,
  views: [initialView] as DaoView[]
}

export type DaoSliceState = typeof initialState;
export default initialState;