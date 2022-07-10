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
import Discussions from '@components/_groups_/Admin/Discussions/Discussions.jsx';

export enum AdminWidgetTypes{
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

export interface AdminWidgetRender {
  id: AdminWidgetTypes;
  name: string;
  Component: () => JSX.Element;
} 

const adminWidgets: AdminWidgetRender[] = [
  {
    id: AdminWidgetTypes.AboutDao,
    name: 'About DAO',
    Component: AboutDao,
  },
  {
    id: AdminWidgetTypes.ExpectedEvents,
    name: 'Expected Events',
    Component: ExpectedEvents,
  },
  {
    id: AdminWidgetTypes.Calendar,
    name: 'Сalendar',
    Component: BlockCalendar,
  },
  {
    id: AdminWidgetTypes.Reviews,
    name: 'Reviews',
    Component: Reviews,
  },
  {
    id: AdminWidgetTypes.Projects,
    name: 'Projects',
    Component: Projects,
  },
  {
    id: AdminWidgetTypes.Twitter,
    name: 'Twitter',
    Component: Twitter,
  },
  {
    id: AdminWidgetTypes.RecentActivity,
    name: 'Recent Activity',
    Component: RecentActivity,
  },
  {
    id: AdminWidgetTypes.ContributorProfiles,
    name: 'Profiles of Top Contributors',
    Component: ContributorProfiles,
  },
  {
    id: AdminWidgetTypes.MonthlyPlan,
    name: 'Monthly Plan',
    Component: MonthlyPlan,
  },
  {
    id: AdminWidgetTypes.TotalBalance,
    name: 'Total balance',
    Component: TotalBalance,
  },
  {
    id: AdminWidgetTypes.Portfolio,
    name: 'Portfolio',
    Component: Portfolio,
  },
  {
    id: AdminWidgetTypes.Notifications,
    name: 'Notification Center',
    Component: Notifications,
  },
  {
    id: AdminWidgetTypes.Discussions,
    name: 'Discussions',
    Component: Discussions,
  },
  {
    id: AdminWidgetTypes.Transactions,
    name: 'Recent Transactions',
    Component: Transactions,
  },
  {
    id: AdminWidgetTypes.Chart,
    name: 'Chart',
    Component: Chart,
  },
  {
    id: AdminWidgetTypes.Proposals,
    name: 'Proposals',
    Component: Proposals,
  },
  {
    id: AdminWidgetTypes.Blogs,
    name: 'Blogs',
    Component: Blogs,
  },
  {
    id: AdminWidgetTypes.Tokens,
    name: 'Tokens',
    Component: Tokens,
  },
];

export default adminWidgets;