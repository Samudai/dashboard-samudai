import types from "./types"

export const getProjectsState = (state) => {
  return state.widgets[types.projects];
}