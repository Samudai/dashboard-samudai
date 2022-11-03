import {
  Discussion,
  DiscussionEnums,
  Message,
} from '@samudai_xyz/gateway-consumer-types';

export interface discussionResponse {
  message: string;
  data: {
    analytics: {
      date: string;
      value: number;
    }[];
  };
}
