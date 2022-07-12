import { WidgetData, WidgetTypes } from './types';

const layout: WidgetData[] = [
  {
    id: WidgetTypes.Chart,
    name: "Chart",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 0,
    order: 0
  }, {
    id: WidgetTypes.Calendar,
    name: "Calendar",
    active: true,
    draggable: true,
    col_id: 0,
    row_id: 0,
    order: 1
  }, {
    id: WidgetTypes.Proposals,
    name: "Proposals",
    active: true,
    draggable: true,
    col_id: 0,
    row_id: 0,
    order: 2
  }, {
    id: WidgetTypes.Blogs,
    name: "Blogs",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 0,
    order: 3
  }, {
    id: WidgetTypes.Projects,
    name: "Projects",
    active: true,
    draggable: true,
    col_id: 0,
    row_id: 0,
    order: 4
  }, {
    id: WidgetTypes.ContributorProfiles,
    name: "Contributor Profiles",
    active: true,
    draggable: true,
    col_id: 0,
    row_id: 0,
    order: 5
  }, {
    id: WidgetTypes.AboutDao,
    name: "About DAO",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 0,
    order: 0
  }, {
    id: WidgetTypes.Reviews,
    name: "Reviews",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 0,
    order: 1
  }, {
    id: WidgetTypes.ExpectedEvents ,
    name: "Expected Events",
    active: true,
    draggable: true,
    col_id: 1,
    row_id: 0,
    order: 2
  }, {
    id: WidgetTypes.RecentActivity,
    name: "Recent Activity",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 0,
    order: 3
  }, {
    id: WidgetTypes.Twitter,
    name: "Twitter",
    active: true,
    draggable: true,
    col_id: 1,
    row_id: 0,
    order: 4
  }, {
    id: WidgetTypes.MonthlyPlan,
    name: "Monthly Plan",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 0,
    order: 5
  }, {
    id: WidgetTypes.TotalBalance,
    name: "Total Balance",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 1,
    order: 0
  }, {
    id: WidgetTypes.Tokens,
    name: "Tokens",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 1,
    order: 1
  }, {
    id: WidgetTypes.Transactions,
    name: "Recent Transaction",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 1,
    order: 0
  }, {
    id: WidgetTypes.Portfolio,
    name: "Portfolio",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 2,
    order: 0
  }, {
    id: WidgetTypes.Notifications,
    name: "Notification Center",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 2,
    order: 1
  }, {
    id: WidgetTypes.Discussions,
    name: "Discussions",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 2,
    order: 0
  }
];

export default layout;