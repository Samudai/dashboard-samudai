import { Moment } from "moment";

export interface MembersFetchData {
  id: number;
  name: string;
  img: string;
}

export interface ProjectData {
  name: string;
  startDate: Moment;
  endDate: Moment;
  members: MembersFetchData[];
}

export interface MembersProps {
  members: MembersFetchData[];
  setMembers: (value: MembersFetchData[]) => void;
}

export interface ProjectCalendarButtonProps {
  className?: string;
  onClick?: () => void;
}

export interface AttachmentsProps {
  attachments: File[];
  setAttachments: (files: File[]) => void;
}