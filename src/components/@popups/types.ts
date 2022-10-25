export interface PopupShowProps {
  active: boolean;
  onClose: () => void;
  dData?: any[];
  gData?: any[];
  setGdata?: () => void;
  contributor?: boolean;
}
