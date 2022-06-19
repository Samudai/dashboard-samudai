export const overflowText = (text, length) => {
  if(!text || typeof text !== 'string' || text === "") return "";
  if(text.length <= length) return text;

  return text.slice(0, length) + " ...";
}