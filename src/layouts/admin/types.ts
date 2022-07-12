export enum WidgetTypes{
  AboutDao,
  ExpectedEvents,
  Calendar,
  Reviews, 
  Projects,
  Twitter,
  RecentActivity,
  ContributorProfiles,
  MonthlyPlan,
  TotalBalance,
  Portfolio,
  Notifications,
  Discussions,
  Transactions,
  Chart,
  Proposals,
  Blogs,
  Tokens
};

export interface WidgetData {
  id: WidgetTypes;
  name: string;
  draggable: boolean;
  active: boolean;
  row_id: number;
  col_id: number;
  order: number;
  popup_id: number;
}

export interface WidgetComponent {
  id: WidgetTypes;
  component: (() => JSX.Element) | React.FC<{}>;
}

export type ColsMap = Map<number, WidgetData[]>;