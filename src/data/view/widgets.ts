import { WidgetList } from 'types/DAO';
import { WidgetComponent } from './types';
import * as AdminWidgets from 'components/@widgets';

export const widgets: WidgetComponent[] = [
  { id: WidgetList.Chart, component: AdminWidgets.Chart },
  { id: WidgetList.Calendar, component: AdminWidgets.BlockCalendar },
  { id: WidgetList.Proposals, component: AdminWidgets.Proposals },
  { id: WidgetList.Blogs, component: AdminWidgets.Blogs },
  { id: WidgetList.Projects, component: AdminWidgets.Projects },
  { id: WidgetList.ContributorProfiles, component: AdminWidgets.ContributorProfiles },
  { id: WidgetList.AboutDao, component: AdminWidgets.AboutDao },
  { id: WidgetList.Reviews, component: AdminWidgets.Reviews },
  { id: WidgetList.ExpectedEvents, component: AdminWidgets.ExpectedEvents },
  { id: WidgetList.RecentActivity, component: AdminWidgets.RecentActivity },
  { id: WidgetList.Twitter, component: AdminWidgets.BlockTwitter },
  { id: WidgetList.MonthlyPlan, component: AdminWidgets.MonthlyPlan },
  { id: WidgetList.TotalBalance, component: AdminWidgets.TotalBalance },
  { id: WidgetList.Tokens, component: AdminWidgets.Tokens },
  { id: WidgetList.Transactions, component: AdminWidgets.Transactions },
  { id: WidgetList.Portfolio, component: AdminWidgets.Portfolio },
  { id: WidgetList.Notifications, component: AdminWidgets.NotificationCenter },
  { id: WidgetList.Discussions, component: AdminWidgets.Discussions },
];
