import { Applicant, Bounty, Opportunity } from '@samudai_xyz/gateway-consumer-types';
import { ApplicantType } from '@samudai_xyz/gateway-consumer-types/dist/types/jobs/enums';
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

export interface createApplicantRequest {
  applicant: Applicant;
  type: ApplicantType
}

export interface getOpportunityByDaoIdResponse {
  data: {
    opportunities: OpportunityResponse[];
  };
  message: string;
}

export interface getBountyByDaoIdResponse {
  data: {
    bounty: OpportunityResponse[];
  };
  message: string;
}

export interface getSkillsForJob {
  data: {
    skills: string[];
  };
  message: string;
}