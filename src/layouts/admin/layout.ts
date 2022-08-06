import { WidgetData, WidgetTypes } from './types';

const layout: WidgetData[] = [
  {
    id: WidgetTypes.Chart,
    name: "DAO Stats",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 0,
    order: 0,
    popup_id: 0
  }, {
    id: WidgetTypes.Calendar,
    name: "Calendar",
    active: true,
    draggable: true,
    col_id: 0,
    row_id: 0,
    order: 1,
    popup_id: 3
  }, {
    id: WidgetTypes.Proposals,
    name: "Recent Proposals",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 0,
    order: 2,
    popup_id: 7
  }, {
    id: WidgetTypes.Blogs,
    name: "Websites / Blogs",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 0,
    order: 3,
    popup_id: 6
  }, {
    id: WidgetTypes.Projects,
    name: "Projects",
    active: true,
    draggable: true,
    col_id: 0,
    row_id: 0,
    order: 4,
    popup_id: 5
  }, {
    id: WidgetTypes.ContributorProfiles,
    name: "Profiles of Top Contributors",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 0,
    order: 5,
    popup_id: 10
  }, {
    id: WidgetTypes.AboutDao,
    name: "About DAO",
    active: true,
    draggable: true,
    col_id: 1,
    row_id: 0,
    order: 0,
    popup_id: 1
  }, {
    id: WidgetTypes.Reviews,
    name: "Reviews",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 0,
    order: 1,
    popup_id: 4
  }, {
    id: WidgetTypes.ExpectedEvents,
    name: "Expected Events",
    active: true,
    draggable: true,
    col_id: 1,
    row_id: 0,
    order: 2,
    popup_id: 2
  }, {
    id: WidgetTypes.RecentActivity,
    name: "Recent Activity",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 0,
    order: 3,
    popup_id: 9
  }, {
    id: WidgetTypes.Twitter,
    name: "Twitter",
    active: true,
    draggable: true,
    col_id: 1,
    row_id: 0,
    order: 4,
    popup_id: 8
  }, {
    id: WidgetTypes.MonthlyPlan,
    name: "Monthly Plan",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 0,
    order: 5,
    popup_id: 11
  }, {
    id: WidgetTypes.TotalBalance,
    name: "Total Balance",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 1,
    order: 0,
    popup_id: 12
  }, {
    id: WidgetTypes.Tokens,
    name: "Tokens",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 1,
    order: 1,
    popup_id: 16
  }, {
    id: WidgetTypes.Transactions,
    name: "Recent Transaction",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 1,
    order: 0,
    popup_id: 17
  }, {
    id: WidgetTypes.Portfolio,
    name: "Portfolio",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 2,
    order: 0,
    popup_id: 13
  }, {
    id: WidgetTypes.Notifications,
    name: "Notification Center",
    active: true,
    draggable: false,
    col_id: 0,
    row_id: 2,
    order: 1,
    popup_id: 14
  }, {
    id: WidgetTypes.Discussions,
    name: "Discussions",
    active: true,
    draggable: false,
    col_id: 1,
    row_id: 2,
    order: 0,
    popup_id: 15
  }
];

export default layout;