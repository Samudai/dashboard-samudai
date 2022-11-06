import { decrypt, encrypt } from './enc-dec';
import {
  DiscussionEnums,
  Message,
  ProjectFile,
  TaskFile,
} from '@samudai_xyz/gateway-consumer-types';
import axios from 'axios';
import store from 'store/store';
import { toast } from 'utils/toast';
import { FileUploadType } from 'utils/types/FileUpload';
import { makeStorage } from './web3storage';

const localData = localStorage.getItem('signUp');
const parsedData = JSON.parse(localData!);
const memberId = parsedData.member_id;

const headers = {
  authorization: 'Bearer ' + store.getState().commonReducer.jwt,
};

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
    const cid = await storage.put([fileData]);
    const url = cid.toString();
    console.log('url', url);
    if (fileUploadType === FileUploadType.PROJECT) {
      const projectFile: ProjectFile = {
        project_file_id: '',
        folder_id: id!,
        name: file.name,
        url: url,
        metadata: {},
      };
      const fileUploadResult = await axios.post(
        `${process.env.REACT_APP_GATEWAY}api/file/upload/project`,
        {
          projectFile,
        },
        { headers }
      );
      if (fileUploadResult.status === 200) {
        projectFile.project_file_id = fileUploadResult.data.data.project_file_id;
        return projectFile;
      } else {
        return null;
      }
    } else if (fileUploadType === FileUploadType.TASK) {
      const taskFile: TaskFile = {
        task_file_id: '',
        task_id: id!,
        name: file.name,
        url: url,
      };
      const fileUploadResult = await axios.post(
        `${process.env.REACT_APP_GATEWAY}api/file/upload/task`,
        {
          taskFile,
        },
        {
          headers: {
            authorization: 'Bearer ' + localStorage.getItem('jwt'),
            daoid: store.getState().commonReducer.activeDao,
          },
        }
      );
      if (fileUploadResult.status === 200) {
        taskFile.task_file_id = fileUploadResult.data.data.task_file_id;
        return taskFile;
      } else {
        return null;
      }
    } else if (fileUploadType === FileUploadType.DISCUSSIONS) {
      const dicussionFile: Message = {
        message_id: '',
        discussion_id: id!,
        type: DiscussionEnums.MessageType.FILE,
        content: file.name,
        attachment_link: url,
        sender_id: memberId!,
      };
      const fileUploadResult = await axios.post(
        `${process.env.REACT_APP_GATEWAY}api/discussion/message/create`,
        {
          message: dicussionFile,
        },
        {
          headers: {
            authorization: 'Bearer ' + localStorage.getItem('jwt'),
            daoid: store.getState().commonReducer.activeDao,
          },
        }
      );
      if (fileUploadResult.status === 200) {
        return url;
      } else {
        return null;
      }
    }
  } catch (error) {
    throw error;
  }
};

export const downloadFile = async (url: string) => {
  try {
    const storage = makeStorage();
    const result = await storage.get(url);
    console.log(result);
    const files: any = await result?.files();
    console.log(await files[0]?.arrayBuffer());
    files![0].arrayBuffer().then((buffer: any) => {
      const file = new File([buffer], files![0].name);
      const dec = decrypt(file);
    });
  } catch (err) {
    toast('Failure', 5000, 'Failed to download file', 'error')();
    console.log(err);
  }
};
