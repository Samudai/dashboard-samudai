export class FileAPI {
  static extensions = {
    Media: 'fig,mp4,mov,wmv,avi,avchd,flv,f4v,swf,mkv,webm,mpeg-2,mp3',
    Image: 'tif,tiff,bmp,jpg,jpeg,gif,png,eps,webp',
    Figma: 'fig',
    Svg: 'svg',
  };

  static getFileType(fileName: string) {
    const ext = FileAPI.getFileExt(fileName);
    
    if(!ext) return null;
    
    for(let [type, extGroup] of Object.entries(FileAPI.extensions)) {
      if(extGroup.includes(ext)) {
        return type.toLowerCase();
      }
    }

    return null;
  }

  static getFileExt(fileName: string) {
    return fileName.split('.').pop()?.toLowerCase().trim();
  }
}