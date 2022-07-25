import dayjs from "dayjs";

export interface MembersFetchData {
  id: number;
  name: string;
  img: string;
}

export interface ProjectData {
  name: string;
  startDate: dayjs.Dayjs;
  endDate: dayjs.Dayjs;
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