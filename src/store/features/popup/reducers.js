import { isBool } from "@/scripts/utils"

export default  {
  toggleAddWidget: (state, action) => {
    state.isAddWidget = isBool(action.payload) ? action.payload : !state.isAddWidget;
  }
}