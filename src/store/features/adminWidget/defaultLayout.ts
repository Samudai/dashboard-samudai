import { AdminWidgetTypes } from '@/widgets';

export interface AdminWidget {
  layout: number[] | number;
  order: number;
  widgetId: AdminWidgetTypes;
  orderInPopup: number | null;
  isDraggable: boolean;
  active: boolean;
}

const defaultLayout: AdminWidget[] = [
  {
    layout: [0, 0],
    order: 0,
    widgetId: AdminWidgetTypes.Chart,
    orderInPopup: null,
    isDraggable: false,
    active: true,
  },
  {
    layout: [0, 0],
    order: 1,
    widgetId: AdminWidgetTypes.Calendar,
    orderInPopup: 2,
    isDraggable: true,
    active: true,
  },
  {
    layout: [0, 0],
    order: 2,
    widgetId: AdminWidgetTypes.Proposals,
    orderInPopup: null,
    isDraggable: false,
    active: true,
  },
  {
    layout: [0, 0],
    order: 3,
    widgetId: AdminWidgetTypes.Blogs,
    orderInPopup: null,
    isDraggable: false,
    active: true,
  },
  {
    layout: [0, 0],
    order: 4,
    widgetId: AdminWidgetTypes.Projects,
    orderInPopup: 4,
    isDraggable: true,
    active: true,
  },
  {
    layout: [0, 0],
    order: 5,
    widgetId: AdminWidgetTypes.ContributorProfiles,
    orderInPopup: 7,
    isDraggable: false,
    active: true,
  },
  {
    layout: [0, 1],
    order: 0,
    widgetId: AdminWidgetTypes.AboutDao,
    orderInPopup: 0,
    isDraggable: false,
    active: true,
  },
  {
    layout: [0, 1],
    order: 1,
    widgetId: AdminWidgetTypes.Reviews,
    orderInPopup: 3,
    isDraggable: false,
    active: true,
  },
  {
    layout: [0, 1],
    order: 2,
    widgetId: AdminWidgetTypes.ExpectedEvents,
    orderInPopup: 1,
    isDraggable: true,
    active: true,
  },
  {
    layout: [0, 1],
    order: 3,
    widgetId: AdminWidgetTypes.RecentActivity,
    orderInPopup: 6,
    isDraggable: false,
    active: true,
  },
  {
    layout: [0, 1],
    order: 4,
    widgetId: AdminWidgetTypes.Twitter,
    orderInPopup: 5,
    isDraggable: true,
    active: true,
  },
  {
    layout: [0, 1],
    order: 5,
    widgetId: AdminWidgetTypes.MonthlyPlan,
    orderInPopup: 8,
    isDraggable: false,
    active: true,
  },
  {
    layout: [1, 0],
    order: 0,
    widgetId: AdminWidgetTypes.TotalBalance,
    orderInPopup: 9,
    isDraggable: false,
    active: true,
  },
  {
    layout: [1, 0],
    order: 1,
    widgetId: AdminWidgetTypes.Tokens,
    orderInPopup: null,
    isDraggable: false,
    active: true,
  },
  {
    layout: [1, 1],
    order: 0,
    widgetId: AdminWidgetTypes.Transactions,
    orderInPopup: 13,
    isDraggable: false,
    active: true,
  },
  {
    layout: [2, 0],
    order: 0,
    widgetId: AdminWidgetTypes.Portfolio,
    orderInPopup: 10,
    isDraggable: false,
    active: true,
  },
  {
    layout: [2, 0],
    order: 1,
    widgetId: AdminWidgetTypes.Notifications,
    orderInPopup: 11,
    isDraggable: false,
    active: true,
  },
  {
    layout: [2, 1],
    order: 0,
    widgetId: AdminWidgetTypes.Discussions,
    orderInPopup: 12,
    isDraggable: false,
    active: true,
  },
];

export default defaultLayout;
