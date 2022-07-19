import { WidgetTypes, WidgetComponent } from './types';
import * as AdminWidgets from 'components/@widgets';

export const widgets: WidgetComponent[] = [
  { id: WidgetTypes.Chart, component: AdminWidgets.Chart },
  { id: WidgetTypes.Calendar, component: AdminWidgets.BlockCalendar },
  { id: WidgetTypes.Proposals, component: AdminWidgets.Proposals },
  { id: WidgetTypes.Blogs, component: AdminWidgets.Blogs },
  { id: WidgetTypes.Projects, component: AdminWidgets.Projects },
  { id: WidgetTypes.ContributorProfiles, component: AdminWidgets.ContributorProfiles },
  { id: WidgetTypes.AboutDao, component: AdminWidgets.AboutDao },
  { id: WidgetTypes.Reviews, component: AdminWidgets.Reviews },
  { id: WidgetTypes.ExpectedEvents, component: AdminWidgets.ExpectedEvents },
  { id: WidgetTypes.RecentActivity, component: AdminWidgets.RecentActivity },
  { id: WidgetTypes.Twitter, component: AdminWidgets.BlockTwitter },
  { id: WidgetTypes.MonthlyPlan, component: AdminWidgets.MonthlyPlan },
  { id: WidgetTypes.TotalBalance, component: AdminWidgets.TotalBalance },
  { id: WidgetTypes.Tokens, component: AdminWidgets.Tokens },
  { id: WidgetTypes.Transactions, component: AdminWidgets.Transactions },
  { id: WidgetTypes.Portfolio, component: AdminWidgets.Portfolio },
  { id: WidgetTypes.Notifications, component: AdminWidgets.NotificationCenter },
  { id: WidgetTypes.Discussions, component: AdminWidgets.Discussions },
];
