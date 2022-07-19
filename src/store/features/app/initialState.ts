import Themes from 'root/Themes';

export interface AppSliceState {
  theme: Themes;
  sidebarActive: boolean;
}

export const initialState: AppSliceState = {
  theme: Themes.DARK,
  sidebarActive: false,
};
