import { TaskStatus } from 'utils/types/Project';
export interface PopupSliceState {
  active: number;
  status: 'OPEN ALL' | 'CLOSE ALL';
  taskAdd: TaskStatus | null;
}

const initialState: PopupSliceState = {
  active: 0,
  status: 'OPEN ALL',
  taskAdd: null
};

export default initialState;
