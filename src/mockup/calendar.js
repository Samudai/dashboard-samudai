const { tryRandomInt } = require("@/scripts/utils");

export default [
  { date: new Date(2022, 4, tryRandomInt(5, 25)), meetings: [0,1,2,3] },
  { date: new Date(2022, 4, tryRandomInt(5, 25)), meetings: [0,1,2,3] },
  { date: new Date(2022, 5, tryRandomInt(5, 25)), meetings: [0,1,2,3] },
  { date: new Date(2022, 5, tryRandomInt(5, 25)), meetings: [0,1,2,3] },
  { date: new Date(2022, 6, tryRandomInt(5, 25)), meetings: [0,1,2,3] },
  { date: new Date(2022, 6, tryRandomInt(5, 25)), meetings: [0,1,2,3] },
]