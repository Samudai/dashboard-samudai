export interface PopupSliceState {
  active: number;
  status: 'OPEN ALL' | 'CLOSE ALL';
}

const initialState: PopupSliceState = {
  active: 0,
  status: 'OPEN ALL'
};

export default initialState;
