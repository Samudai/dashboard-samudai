import { IWidget, WidgetList } from 'types/DAO';
import AboutDao from 'components/@widgets/AboutDao/AboutDao';
import BlockCalendar from 'components/@widgets/BlockCalendar/BlockCalendar';
import BlockTwitter from 'components/@widgets/BlockTwitter/BlockTwitter';
import Blogs from 'components/@widgets/Blogs/Blogs';
import Chart from 'components/@widgets/Chart/Chart';
import ContributorProfiles from 'components/@widgets/ContributorProfiles/ContributorProfiles';
import Discussions from 'components/@widgets/Discussions/Discussions';
import ExpectedEvents from 'components/@widgets/ExpectedEvents/ExpectedEvents';
import MonthlyPlan from 'components/@widgets/MonthlyPlan/MonthlyPlan';
import Portfolio from 'components/@widgets/Portfolio/Portfolio';
import Projects from 'components/@widgets/Projects/Projects';
import Proposals from 'components/@widgets/Proposals/Proposals';
import RecentActivity from 'components/@widgets/RecentActivity/RecentActivity';
import Reviews from 'components/@widgets/Reviews/Reviews';
import Tokens from 'components/@widgets/Tokens/Tokens';
import TotalBalance from 'components/@widgets/TotalBalance/TotalBalance';
import Transactions from 'components/@widgets/Transactions/Transactions';
import NotificationCenter from 'components/@widgets/NotificationCenter/NotificationsCenter';
interface WidgetComponent {
  id: WidgetList;
  component: (() => JSX.Element) | React.FC<{}>;
}

export const widgets: WidgetComponent[] = [
  { id: WidgetList.Chart, component: Chart },
  { id: WidgetList.Calendar, component: BlockCalendar },
  { id: WidgetList.Proposals, component: Proposals },
  { id: WidgetList.Blogs, component: Blogs },
  { id: WidgetList.Projects, component: Projects },
  { id: WidgetList.ContributorProfiles, component: ContributorProfiles },
  { id: WidgetList.AboutDao, component: AboutDao },
  { id: WidgetList.Reviews, component: Reviews },
  { id: WidgetList.ExpectedEvents, component: ExpectedEvents },
  { id: WidgetList.RecentActivity, component: RecentActivity },
  { id: WidgetList.Twitter, component: BlockTwitter },
  { id: WidgetList.MonthlyPlan, component: MonthlyPlan },
  { id: WidgetList.TotalBalance, component: TotalBalance },
  { id: WidgetList.Tokens, component: Tokens },
  { id: WidgetList.Transactions, component: Transactions },
  { id: WidgetList.Portfolio, component: Portfolio },
  { id: WidgetList.Notifications, component: NotificationCenter },
  { id: WidgetList.Discussions, component: Discussions },
];
