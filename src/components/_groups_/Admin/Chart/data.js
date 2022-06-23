import { tryRandomInt } from "@/scripts/utils";
const data = [];

for(let i = 0; i < 31; i++) {
  data.push({
    date: new Date(2000, 4, i + 2).toISOString().substring(0, 10),
    value: tryRandomInt(900, 6000)
  });
}

export default data;