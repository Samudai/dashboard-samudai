import { WidgetData } from "@/layouts/admin/types";

export interface AdminLayoutSliceState {
  items: WidgetData[];
}

export const initialState: AdminLayoutSliceState = {
  items: [],
};
