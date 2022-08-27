import { IUser } from "./Project";

export interface IClan {}
export interface IChat {
  id: string;
  clan_id: string | null;
  messages: IMessage[];
  members: IUser[];
  updated_at: string;
  created_at: string;
}
export interface IMessage {
  id: string;
  user: IUser;
  reply: IMessage[]
  text: string;
  readed: boolean;
  attachments: IAttachment[];
  updated_at: string;
  created_at: string;
};
export interface IAttachment {
  id: string;
  name: string;
  size: string;
  url: string;
}