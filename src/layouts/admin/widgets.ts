import { WidgetTypes, WidgetComponent } from './types';
import Chart from '@components/_groups_/Admin/Chart/Chart';
import BlockCalendar from '@components/_groups_/Admin/BlockCalendar/BlockCalendar';
import Proposals from '@components/_groups_/Admin/Proposals/Proposals';
import Blogs from '@components/_groups_/Admin/Blogs/Blogs';
import Projects from '@components/_groups_/Admin/Projects/Projects';
import ContributorProfiles from '@components/_groups_/Admin/ContributorProfiles/ContributorProfiles';
import AboutDao from '@components/_groups_/Admin/AboutDao/AboutDao';
import Reviews from '@components/_groups_/Admin/Reviews/Reviews';
import ExpectedEvents from '@components/_groups_/Admin/ExpectedEvents/ExpectedEvents';
import RecentActivity from '@components/_groups_/Admin/RecentActivity/RecentActivity';
import Twitter from '@components/_groups_/Admin/Twitter/BlockTwitter';
import MonthlyPlan from '@components/_groups_/Admin/MonthlyPlan/MonthlyPlan';
import TotalBalance from '@components/_groups_/Admin/TotalBalance/TotalBalance';
import Tokens from '@components/_groups_/Admin/Tokens/Tokens';
import Transactions from '@components/_groups_/Admin/Transactions/Transactions';
import Portfolio from '@components/_groups_/Admin/Portfolio/Portfolio';
import Notifications from '@components/_groups_/Admin/NotificationCenter/Notifications';
import Discussions from '@components/_groups_/Admin/Discussions/Discussions';

export const widgets: WidgetComponent[] = [
  { id: WidgetTypes.Chart, component: Chart },
  { id: WidgetTypes.Calendar, component: BlockCalendar },
  { id: WidgetTypes.Proposals, component: Proposals },
  { id: WidgetTypes.Blogs, component: Blogs },
  { id: WidgetTypes.Projects, component: Projects },
  { id: WidgetTypes.ContributorProfiles, component: ContributorProfiles },
  { id: WidgetTypes.AboutDao, component: AboutDao },
  { id: WidgetTypes.Reviews, component: Reviews },
  { id: WidgetTypes.ExpectedEvents, component: ExpectedEvents },
  { id: WidgetTypes.RecentActivity, component: RecentActivity },
  { id: WidgetTypes.Twitter, component: Twitter },
  { id: WidgetTypes.MonthlyPlan, component: MonthlyPlan },
  { id: WidgetTypes.TotalBalance, component: TotalBalance },
  { id: WidgetTypes.Tokens, component: Tokens },
  { id: WidgetTypes.Transactions, component: Transactions },
  { id: WidgetTypes.Portfolio, component: Portfolio },
  { id: WidgetTypes.Notifications, component: Notifications },
  { id: WidgetTypes.Discussions, component: Discussions },
];
