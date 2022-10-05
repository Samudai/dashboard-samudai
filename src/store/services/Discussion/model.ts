export interface creatDiscussionRequest {
  main: {
    discussion: {
      dao_id: string;
      topic: string;
      description: string;
      created_by: string;
      category: string;
      category_id?: string;
      closed: boolean;
    };
  };
}
