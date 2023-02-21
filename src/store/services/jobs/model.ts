import { Bounty, Opportunity } from '@samudai_xyz/gateway-consumer-types';
import { OpportunityResponse } from 'utils/types/Jobs';


export interface getOpportunityByIdResponse {
  data: Opportunity;
  message: string;
}

export interface createOpportunityRequest {
  opportunity: Opportunity;
}

export interface createBountyRequest {
  bounty: Bounty;
}

export interface getOpportunityByDaoIdResponse {
  data: {
    opportunities: OpportunityResponse[];
  };
  message: string;
}

export interface getSkillsForJob {
  data: {
    skills: string[];
  };
  message: string;
}