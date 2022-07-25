export interface TabNavigationProps {
  data: string[];
  value: string;
  onChange: (tab: string) => void;
}

export interface TabBackground {
  width: string | number;
  left: string | number;
}
