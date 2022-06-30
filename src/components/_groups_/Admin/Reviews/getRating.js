export default function getRating(arr) {
  return arr.reduce((acc, { rating }) => acc + rating, 0) / arr.length;
}