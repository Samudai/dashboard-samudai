import { IWidget, WidgetList } from "types/DAO";

export interface WidgetComponent {
  id: WidgetList;
  component: (() => JSX.Element) | React.FC<{}>;
}

export type ColsMap = Map<number, IWidget[]>;