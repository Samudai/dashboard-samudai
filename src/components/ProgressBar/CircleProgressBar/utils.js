export const getRadians = (degree) => {
  return degree * (Math.PI / 180);
};

export const getLines = (ctx, text, maxWidth) => {
  let lineHeight = parseInt(ctx.font.match(/\d+/));
  let lines = [];

  if(maxWidth === 'auto') {
    lines.push(text);
  } else {
    let words = text.split(' ');
    let currentLine = words[0];
    let word, width;

    for(let i = 1; i < words.length; i++) {
      word = words[i];
      width = ctx.measureText(currentLine + ' ' + word).width;

      if(width < maxWidth) {
        currentLine += ` ${word}`
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    }
    lines.push(currentLine);
  }

  return { lines, lineHeight };
}