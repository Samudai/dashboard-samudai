import { decrypt, encrypt } from './enc-dec';
import { ProjectFile, TaskFile } from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import { FileUploadType } from 'utils/types/FileUpload';
import { makeStorage } from './web3storage';

export const uploadFile = async (
  file: File,
  fileUploadType: FileUploadType,
  id?: string
) => {
  try {
    const storage = makeStorage();

    const fileArray = await file.arrayBuffer();
    const encryptedFile = encrypt(fileArray);
    const fileData = new File([encryptedFile as any], file.name, { type: file.type });
    const cid = storage.put([fileData]);
    const url = cid.toString();
    if (fileUploadType === FileUploadType.PROJECT) {
      const projectFile: ProjectFile = {
        project_file_id: '',
        project_id: id!,
        name: file.name,
        url: url,
      };
      const fileUploadResult = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/file/project/upload`,
        {
          projectFile,
        }
      );
      return fileUploadResult.data;
    } else if (fileUploadType === FileUploadType.TASK) {
      const taskFile: TaskFile = {
        task_file_id: '',
        task_id: id!,
        name: file.name,
        url: url,
      };
      const fileUploadResult = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/file/task/upload`,
        {
          taskFile,
        }
      );
      return fileUploadResult.data;
    }
  } catch (error) {
    console.log(error);
  }
};

export const downloadFile = async (url: string) => {
  try {
    const storage = makeStorage();
    const result = await storage.get(url);
    const files: any = result?.files();
    files![0].arrayBuffer().then((buffer: any) => {
      const file = new File([buffer], files![0].name);
      const dec = decrypt(buffer);
    });
  } catch (err) {
    console.log(err);
  }
};
