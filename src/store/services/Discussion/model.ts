export interface creatDiscussionRequest {
  discussion: {
    dao_id: string;
    topic: string;
    description: string;
    created_by: string;
    category: string;
    category_id?: string;
    closed: boolean;
  };
}

export interface getDiscussionResponse {
  message: string;
  data: DiscussionData[];
  error?: string;
}

export interface DiscussionData {
  discussion_id: string;
  dao_id: string;
  topic: string;
  description: string;
  created_by: string;
  updated_by: string;
  category: string;
  category_id: string;
  closed: boolean;
  created_at: string;
  updated_at: string;
}
