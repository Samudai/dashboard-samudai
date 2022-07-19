import { WidgetData } from "root/layouts/admin/types";

export interface AdminLayoutSliceState {
  items: WidgetData[];
}

export const initialState: AdminLayoutSliceState = {
  items: [],
};
