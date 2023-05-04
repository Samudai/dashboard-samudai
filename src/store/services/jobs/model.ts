import { Applicant, Bounty, JobPayout, Opportunity } from '@samudai_xyz/gateway-consumer-types';
import { ApplicantType } from '@samudai_xyz/gateway-consumer-types/dist/types/jobs/enums';
import { OpportunityResponse } from 'utils/types/Jobs';


export interface getOpportunityByIdResponse {
  data: Opportunity;
  message: string;
}

export interface JobPayoutRequest extends Omit<JobPayout, 'payout_id' | 'name'> {
  payout_id?: string;
  name?: string;
}

export interface OpportunityRequest extends Omit<Opportunity, 'job_id' | 'payout'> {
  job_id?: string;
  payout: JobPayoutRequest[];
}

export interface createOpportunityRequest {
  opportunity: OpportunityRequest;
}

export interface BountyRequest extends Omit<Bounty, 'bounty_id' | 'subtask_id' | 'payout'> {
  bounty_id?: string
  subtask_id?: string;
  payout: JobPayoutRequest[];
}

export interface createBountyRequest {
  bounty: BountyRequest;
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