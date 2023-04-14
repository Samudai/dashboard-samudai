import { PayloadAction } from '@reduxjs/toolkit';
import { DiscussionSliceState } from './state';
import { Message } from "@samudai_xyz/gateway-consumer-types";

const reducers = {
  updateBookmarkCount: (state: DiscussionSliceState, { payload }: PayloadAction<number>) => {
    state.bookmarkCount = payload;
  },
  updateBookmarkedDiscussions: (state: DiscussionSliceState, { payload }: PayloadAction<string[]>) => {
    state.bookmarkedDiscussions = payload;
  },
  updateComments: (state: DiscussionSliceState, { payload }: PayloadAction<Message[]>) => {
    state.comments = payload;
  },
};

export default reducers;
