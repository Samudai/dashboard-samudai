import { Dispatch, SetStateAction } from 'react';

export interface PopupShowProps {
  active: boolean;
  onClose: () => void;
  dData?: any[];
  gData?: any[];
  setGdata?: () => void;
  contributor?: boolean;
  googleData?: any;
  setGoogleData?: Dispatch<SetStateAction<any[]>>;
}
