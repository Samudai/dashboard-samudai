export const paymentsHistory_tabs: iPaymentsTab[] = [
  { id: 0, title: "Past Transactions", status: "delivered" },
  { id: 1, title: "Upcoming Payments", status: "pay" },
];

export type iPaymentsTab = {
  id: number;
  title: string;
  status: "delivered" | "pay";
}