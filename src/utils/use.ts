export const toggleScroll = (bool: boolean) => {
  document.body.style.overflow = bool ? "hidden" : "";
}