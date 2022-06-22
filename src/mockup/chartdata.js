import colors from '@/constants/color.json';
import { chartSvgIcons } from '@ui/SVG/groups/ChartSVG';

export default {
  tabs: [
    {
      type: "users",
      name: "Daily Active users",
      icon: chartSvgIcons.users,
      color: colors.blue,
      value: "122"
    },
    {
      type: "contributors",
      name: "Active contributors",
      icon: chartSvgIcons.contributors,
      color: colors.orange,
      value: "57"
    },
    {
      type: "tokens",
      name: "Owners tokens",
      icon: chartSvgIcons.tokens,
      color: colors.lavender,
      value: "90"
    },
    {
      type: "totalAmount",
      name: "Total amount",
      icon: chartSvgIcons.totalAmount,
      color: colors.yellow,
      value: "$500,236.00"
    },
    {
      type: "expectedIncome",
      name: "Expected income",
      icon: chartSvgIcons.expectedIncome,
      color: colors.green,
      value: "$122,236.00"
    },
  ]
}