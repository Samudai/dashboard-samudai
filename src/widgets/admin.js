import React from 'react';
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

export const adminWidgetTypes = {
  aboutDao: 0,
  expectedEvents: 1,
  calendar: 2,
  reviews: 3,
  projects: 4,
  twitter: 5,
  activity: 6,
  profilesContributors: 7,
  mounthlyPlan: 8,
  totalBalance: 9,
  portfolio: 10,
  notifications: 11,
  discussions: 12,
  transactions: 13,
  chart: 14,
  proposals: 15,
  blogs: 16,
  tokens: 17,
};

export default [
  {
    id: adminWidgetTypes.aboutDao,
    name: 'About DAO',
    Component: AboutDao,
  },
  {
    id: adminWidgetTypes.expectedEvents,
    name: 'Expected Events',
    Component: ExpectedEvents,
  },
  {
    id: adminWidgetTypes.calendar,
    name: 'Сalendar',
    Component: BlockCalendar,
  },
  {
    id: adminWidgetTypes.reviews,
    name: 'Reviews',
    Component: Reviews,
  },
  {
    id: adminWidgetTypes.projects,
    name: 'Projects',
    Component: Projects,
  },
  {
    id: adminWidgetTypes.twitter,
    name: 'Twitter',
    Component: Twitter,
  },
  {
    id: adminWidgetTypes.activity,
    name: 'Recent Activity',
    Component: RecentActivity,
  },
  {
    id: adminWidgetTypes.profilesContributors,
    name: 'Profiles of Top Contributors',
    Component: ContributorProfiles,
  },
  {
    id: adminWidgetTypes.mounthlyPlan,
    name: 'Monthly Plan',
    Component: MonthlyPlan,
  },
  {
    id: adminWidgetTypes.totalBalance,
    name: 'Total balance',
    Component: TotalBalance,
  },
  {
    id: adminWidgetTypes.portfolio,
    name: 'Portfolio',
    Component: Portfolio,
  },
  {
    id: adminWidgetTypes.notifications,
    name: 'Notification Center',
    Component: Notifications,
  },
  {
    id: adminWidgetTypes.discussions,
    name: 'Discussions',
    Component: Discussions,
  },
  {
    id: adminWidgetTypes.transactions,
    name: 'Recent Transactions',
    Component: Transactions,
  },
  {
    id: adminWidgetTypes.chart,
    name: 'Chart',
    Component: Chart,
  },
  {
    id: adminWidgetTypes.proposals,
    name: 'Proposals',
    Component: Proposals,
  },
  {
    id: adminWidgetTypes.blogs,
    name: 'Blogs',
    Component: Blogs,
  },
  {
    id: adminWidgetTypes.tokens,
    name: 'Tokens',
    Component: Tokens,
  },
];
