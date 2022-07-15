interface AttachmentType {
  type: string;
  image: string;
}

export const AttachmentPlaceholders: AttachmentType[] = [
  {
    type: 'fig,mp4,mov,wmv,avi,avchd,flv,f4v,swf,mkv,webm,mpeg-2,mp3',
    image: require('@images/ext_types/video.png'),
  },
  {
    type: 'tif,tiff,bmp,jpg,jpeg,gif,png,eps,webp',
    image: require('@images/ext_types/image.png'),
  },
  {
    type: 'fig',
    image: require('@images/ext_types/figma.png'),
  },
  {
    type: 'svg',
    image: require('@images/ext_types/svg.png'),
  },
];

export function getFileExt(name: string) {
  let splitted = name.split('.');
  let ext = splitted.pop();
  let filename = splitted.join('.');

  return [filename, ext];
}

export function getImageByFilename(name: string) {
  const [, ext] = getFileExt(name);
  if (!ext) return null;
  for (let { type, image } of AttachmentPlaceholders) {
    if (type.includes(ext)) {
      return image;
    }
  }
  return null;
}
