import { CIDString, Web3Storage } from 'web3.storage';
import { decrypt, encrypt } from './encryption';

export const storeFile = async (file: File): Promise<CIDString | null> => {
  try {
    if (file) {
      const storage = new Web3Storage({ token: process.env.REACT_APP_WEB3SSTORAGE! });
      const arrayBuffer = await file.arrayBuffer();
      const encryptedData = encrypt(arrayBuffer);
      const fileData: File = new File([encryptedData as any], file.name, {
        type: file.type,
      });
      const cid: CIDString = await storage.put([fileData]);
      return cid;
    } else {
      return null;
    }
  } catch (err) {
    console.log(err);
    return null;
  }
};

export const downloadFile = async (cid: string) => {
  try {
    const storage = new Web3Storage({ token: process.env.REACT_APP_WEB3SSTORAGE! });
    const filesResult = await storage.get(cid);
    const files = await filesResult?.files();
    files![0].arrayBuffer().then((buffer) => {
      const file: File = new File([buffer], files![0].name);
      decrypt(file);
    });
  } catch (err) {
    console.log(err);
  }
};
