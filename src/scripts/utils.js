export const tryRandomInt = (min, max) => {
  return Math.floor(min + Math.random() * (max - min));
}
export const tryRandomFloat = (min, max, fixed) => {
  let number = min + Math.random() * (max - min);
  return isNaN(fixed) ? number : +number.toFixed(fixed);
} 