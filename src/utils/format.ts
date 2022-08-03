export function formatNumberWithCommas(x: string | number) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
export function formatOverflowText(text: string, length: number) {
  if(text.length <= length) return text;
  return text.slice(0, length) + " ...";
}
export function formatTimeFromString(time: string) {
  const ms = 1;
  const s = 1000;
  const m = s * 60;
  const h = m * 60;
  const d = h * 24;
  const number = parseInt(time);
  const factor = +(time.match(/[a-z]+/)?.toString() || "ms")
    .replace('ms', ms.toString())
    .replace('s', s.toString())
    .replace('m', m.toString())
    .replace('h', h.toString())
    .replace('d', d.toString());
  
  return number * factor;
}
export function formatCapitalizeFirst(text: string) {
  return text.charAt(0).toUpperCase() + "" + text.slice(1); 
}