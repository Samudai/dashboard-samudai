export const openUrl = (url) => {
  if (!url.match(/^http?:\/\//i) || !url.match(/^https?:\/\//i)) {
    return url = 'http://' + url;
  } else {
    return url;
  }
}
