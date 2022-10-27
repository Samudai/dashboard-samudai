import {
  DiscoverDAOResponse,
  DiscoverMemberResponse,
} from '@samudai_xyz/gateway-consumer-types';

export interface DiscoveryDaoResp {
  message: string;
  error?: any;
  data?: DiscoverDAOResponse[];
}
export interface DiscoveryMemberResp {
  message: string;
  error?: any;
  data?: DiscoverMemberResponse[];
}

export interface FavDAOReq {
  favouriteDAO: {
    dao_id: string;
    member_id: string;
  };
}
