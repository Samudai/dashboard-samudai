import { IWidget } from 'root/@types/DAO';

export interface getDefaultProviderRequest {
  message: string;
  data?: defaultProviderData;
  error?: any;
}
export interface defaultProviderData {
  id: string;
  dao_id: string;
  provider_type: string;
  address: string;
  created_by: string;
  created_at: string;
  updated_at: null | string;
  chain_id: number;
  is_default: boolean;
  name: string;
}

export interface getBlogResponse {
  message: string;
  error: any;
  data: blogData[];
}

export interface blogData {
  id: string;
  dao_id: string;
  link: string;
  created_at: string;
}

export interface addReviewRequest {
  review: {
    dao_id: string;
    member_id: string;
    content: string;
    rating: number;
  };
}

export interface dashboardIdResponse {
  message: string;
  error?: any;
  data?: {
    dashboards: {
      dashboard_id: string;
      dao_id: string;
      dashboard_name: string;
      description: string;
      default: boolean;
      visibility: string;
      widgets: IWidget[];
      created_at: string;
      updated_at: string;
    }[];
  };
}

export interface updateDashBoardRequest {
  widgets: IWidget[];
}
