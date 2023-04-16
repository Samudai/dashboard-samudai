import { Message } from "@samudai_xyz/gateway-consumer-types";

export interface DiscussionSliceState {
  bookmarkCount: number;
  bookmarkedDiscussions: string[];
  comments: Message[];
  tags: string[];
}

const initialState: DiscussionSliceState = {
  bookmarkCount: 0,
  bookmarkedDiscussions: [],
  comments: [],
  tags: [],
};

export default initialState;
