import About from 'components/@pages/dashboard/elements/About/About';
import Activity from 'components/@pages/dashboard/elements/Activity/Activity';
import Balance from 'components/@pages/dashboard/elements/Balance/Balance';
import Blogs from 'components/@pages/dashboard/elements/Blogs/Blogs';
import Calendar from 'components/@pages/dashboard/elements/Calendar';
import Chart from 'components/@pages/dashboard/elements/Chart/Chart';
import DealPipeline from 'components/@pages/dashboard/elements/DealPipeline/DealPipeline';
import Discussions from 'components/@pages/dashboard/elements/Discussions/Discussions';
import Events from 'components/@pages/dashboard/elements/Events/ExpectedEvents';
import MonthlyPlan from 'components/@pages/dashboard/elements/MonthlyPlan/MonthlyPlan';
import Notifications from 'components/@pages/dashboard/elements/Notifications/NotificationsCenter';
import Portfolio from 'components/@pages/dashboard/elements/Portfolio/Portfolio';
import Profiles from 'components/@pages/dashboard/elements/Profiles/Profiles';
import Projects from 'components/@pages/dashboard/elements/Projects/Projects';
import Proposals from 'components/@pages/dashboard/elements/Proposals/Proposals';
import Reviews from 'components/@pages/dashboard/elements/Reviews/Reviews';
import Tokens from 'components/@pages/dashboard/elements/Tokens/Tokens';
import Transactions from 'components/@pages/dashboard/elements/Transactions/Transactions';
import Twitter from 'components/@pages/dashboard/elements/Twitter/Twitter';
import Links from 'components/@pages/profile/elements/DaoSocials';
import SocialPortfolio from 'components/@pages/profile/elements/SocialPortfolio';
import { WidgetList } from 'utils/types/DAO';

interface WidgetComponent {
  id: WidgetList;
  component: (() => JSX.Element) | React.FC<{}>;
}

export const widgets: WidgetComponent[] = [
  { id: WidgetList.Chart, component: Chart },
  { id: WidgetList.Calendar, component: Calendar },
  { id: WidgetList.Proposals, component: Proposals },
  { id: WidgetList.Blogs, component: Blogs },
  { id: WidgetList.Projects, component: Projects },
  { id: WidgetList.ContributorProfiles, component: Profiles },
  { id: WidgetList.AboutDao, component: About },
  { id: WidgetList.Reviews, component: Reviews },
  { id: WidgetList.ExpectedEvents, component: Events },
  { id: WidgetList.RecentActivity, component: Activity },
  { id: WidgetList.Twitter, component: Twitter },
  // { id: WidgetList.MonthlyPlan, component: MonthlyPlan },
  { id: WidgetList.TotalBalance, component: Balance },
  { id: WidgetList.Tokens, component: Tokens },
  { id: WidgetList.Transactions, component: Transactions },
  // { id: WidgetList.Portfolio, component: Portfolio },
  // { id: WidgetList.Notifications, component: Notifications },
  { id: WidgetList.Discussions, component: Discussions },
  { id: WidgetList.DealPipeline, component: DealPipeline },
  { id: WidgetList.Links, component: Links },
];
