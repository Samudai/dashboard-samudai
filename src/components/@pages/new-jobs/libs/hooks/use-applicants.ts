import { JobsEnums, OpportunityResponse, NotificationsEnums } from "@samudai_xyz/gateway-consumer-types";
import { useTypedSelector } from "hooks/useStore";
import { useCallback, useEffect, useState } from "react";
import { selectAccessList } from "store/features/common/slice";
import { updateApplicantStatusRequest } from "store/services/jobs/model";
import {
  useGetOpportunityByDAOIdBulkMutation,
  useLazyGetApplicantsByJobIdQuery,
  useLazyGetApplicantsByMemberIdQuery,
  useLazyGetOpportunityByIdQuery,
  useUpdateApplicantStatusMutation
} from "store/services/jobs/totalJobs";
import sendNotification from "utils/notification/sendNotification";
import { toast } from "utils/toast";
import { getMemberId } from "utils/utils";

export interface ApplicantStatusRequest {
  jobData : OpportunityResponse;
  member_id: string;
  applicant_id: string
}

export const useApplicants = (noFetch?: boolean) => {
  const [opportunities, setOpportunities] = useState<OpportunityResponse[]>([]);

  const [fetchJobs, {isLoading: firstLoading}] = useGetOpportunityByDAOIdBulkMutation();
  const memberId = getMemberId();
  const [fetchOpportunity] = useLazyGetOpportunityByIdQuery();
  const [fetchApplicants, {isLoading: applicantLoading}] = useLazyGetApplicantsByJobIdQuery();
  const [fetchApplicantsForMember, {data: applicantData, isLoading: secondLoading}] = useLazyGetApplicantsByMemberIdQuery()
  const [updateApplicantStatus] = useUpdateApplicantStatusMutation();
  const accessList = useTypedSelector(selectAccessList)

  const getFilteredList = useCallback((search: string) => {
      if (!opportunities?.length) {
        return [];
      }
      if (search === '') {
        return opportunities;
      }
      return opportunities.filter(item => item.title.toLowerCase().includes(search.toLowerCase()));
  }, [opportunities])

  const getOpportunityDetails = async (jobId: string) => {
    return await fetchOpportunity(jobId)
      .unwrap()
      .then((res) => {
        return res.data.opportunity;
      })
  };

  const getApplicants = async (jobId: string) => {
    return await fetchApplicants(jobId)
      .unwrap()
      .then((res) => {
        return res.data.applicants.members;
      })
  }

  const getApplicantsForMember = async (memberId: string) => {
    return await fetchApplicantsForMember(memberId)
      .unwrap()
      .then((res) => {
        return res.data.applicants;
      })
  }

  const acceptApplicant = async (data: ApplicantStatusRequest) => {
    const payload: updateApplicantStatusRequest = {
      jobAssociatedTaskId : data.jobData.task_id!,
      applicant: {
        job_id: data.jobData.job_id,
        member_id: data.member_id,
        applicant_id: data.applicant_id,
        status: JobsEnums.ApplicantStatusType.ACCEPTED,
        updated_by: memberId,
      },
      type: 'member'
    }

    const opportunity = opportunities.find(i => i.job_id === data.jobData.job_id);
    
    return await updateApplicantStatus(payload)
      .unwrap()
      .then((res) => {
        toast('Success', 5000, 'Applicant accepted', '')();
        sendNotification({
          to: [data.member_id],
          for: NotificationsEnums.NotificationFor.MEMBER,
          from: memberId,
          by: NotificationsEnums.NotificationCreatedby.MEMBER,
          metadata: {
            id: opportunity?.task_id!,
            redirect_link: `/jobs/applied`,
            extra: {
              dao_id: opportunity?.dao_id!,
            }
          },
          type: NotificationsEnums.SocketEventsToServiceJob.JOB_APPLICANT_ACCEPTED,
        });
      })
      .catch(() => {
        toast('Failure', 5000, 'Failed to accept applicant', '')();
      });
  }

  const rejectApplicant = async (data: ApplicantStatusRequest) => {
    const payload: updateApplicantStatusRequest = {
      jobAssociatedTaskId : data.jobData.task_id!,
      applicant: {
        job_id: data.jobData.job_id,
        member_id: data.member_id,
        applicant_id: data.applicant_id,
        status: JobsEnums.ApplicantStatusType.REJECTED,
        updated_by: memberId,
      },
      type: 'member'
    }

    const opportunity = opportunities.find(i => i.job_id === data.jobData.job_id);
    
    return await updateApplicantStatus(payload)
      .unwrap()
      .then((res) => {
        toast('Success', 5000, 'Applicant rejected', '')();
        sendNotification({
          to: [data.member_id],
          for: NotificationsEnums.NotificationFor.MEMBER,
          from: memberId,
          by: NotificationsEnums.NotificationCreatedby.MEMBER,
          metadata: {
            id: opportunity?.task_id!,
            redirect_link: `/jobs/applied`,
            extra: {
              dao_id: opportunity?.dao_id!,
            }
          },
          type: NotificationsEnums.SocketEventsToServiceJob.JOB_APPLICANT_REJECTED,
        });
      })
      .catch(() => {
        toast('Failure', 5000, 'Failed to reject applicant', '')();
      });
  }

  useEffect(() => {
    const dao_ids = Object.keys(accessList).filter(daoid => accessList[daoid] === 'manage_dao');
    if (dao_ids.length && !noFetch) {
      fetchJobs({dao_ids})
        .unwrap()
        .then((res) => setOpportunities(res.data[0].opportunities || []));
    }
  }, [accessList]);

  return {
    isLoading: firstLoading || secondLoading,
    opportunities,
    applicantLoading,
    applicants: applicantData?.data.applicants,
    getFilteredList,
    getOpportunityDetails,
    getApplicants,
    acceptApplicant,
    rejectApplicant,
    getApplicantsForMember
  };
}