import { BountyResponse, JobsEnums } from "@samudai_xyz/gateway-consumer-types";
import { useCallback, useEffect, useState } from "react";
import { createBountyRequest, createSubmissionRequest, updateBountyStatusRequest } from "store/services/jobs/model";
import {
  useCreateBountyMutation,
  useCreateSubmissionMutation,
  useGetOpenBountiesQuery,
  useUpdateBountyMutation,
  useUpdateBountyStatusMutation,
  useDeleteBountyMutation
} from "store/services/jobs/totalJobs";
import { toast } from "utils/toast";
import { getMemberId } from "utils/utils";

export const useBounty = (noFetch?: boolean) => {
  const [bountyList, setBountyList] = useState<BountyResponse[]>([]);

  const { data: bountyData, isLoading: firstLoading } = useGetOpenBountiesQuery(undefined, {skip: noFetch});
  const memberId = getMemberId();
  const [createJob] = useCreateBountyMutation();
  const [updateJob] = useUpdateBountyMutation();
  const [updateStatus] = useUpdateBountyStatusMutation();
  const [deleteStatus] = useDeleteBountyMutation();
  const [addSubmission] = useCreateSubmissionMutation();

  useEffect(() => {
    setBountyList(bountyData?.data.bounty || []);
  }, [bountyData]);

  const createBounty = async (data: createBountyRequest) => {
      await createJob(data)
        .unwrap()
        .then((res) => {
          toast('Success', 5000, 'Bounty is successfully created', '')();
        })
        .catch(() => {
          toast('Failure', 5000, 'Failed to create bounty', '')();
        });
  }

  const updateBounty = async (data: createBountyRequest) => {
      await updateJob(data)
        .unwrap()
        .then((res) => {
          toast('Success', 5000, 'Bounty is successfully updated', '')();
        })
        .catch(() => {
          toast('Failure', 5000, 'Failed to update bounty', '')();
        });
  }

  const getFilteredList = useCallback((search: string) => {
    const list = bountyData?.data.bounty.filter(item => item.status !== 'archived');
      if (!list?.length) {
        return [];
      }
      if (search === '') {
        return list;
      }
      return list.filter(item => item.title.toLowerCase().includes(search.toLowerCase()));
  }, [bountyData])

  const archiveBounty = async (bountyId: string) => {
    const payload: updateBountyStatusRequest = {
      bountyId,
      status: JobsEnums.JobStatus.ARCHIVED,
      updatedBy: memberId,
    }
      await updateStatus(payload)
        .unwrap()
        .then((res) => {
          toast('Success', 5000, 'Bounty is successfully archived', '')();
        })
        .catch(() => {
          toast('Failure', 5000, 'Failed to archive bounty', '')();
        });
  }

  const unarchiveBounty = async (bountyId: string) => {
    const payload: updateBountyStatusRequest = {
      bountyId,
      status: JobsEnums.JobStatus.OPEN,
      updatedBy: memberId,
    }
      await updateStatus(payload)
        .unwrap()
        .then((res) => {
          toast('Success', 5000, 'Bounty is successfully unarchived', '')();
        })
        .catch(() => {
          toast('Failure', 5000, 'Failed to unarchive bounty', '')();
        });
  }

  const removeBounty = async (bountyId: string) => {
      await deleteStatus(bountyId)
        .unwrap()
        .then((res) => {
          toast('Success', 5000, 'Bounty is successfully deleted', '')();
        })
        .catch(() => {
          toast('Failure', 5000, 'Failed to delete bounty', '')();
        });
  }

  const createSubmission = async (data: createSubmissionRequest) => {
      await addSubmission(data)
        .unwrap()
        .then((res) => {
          toast('Success', 5000, 'Successfully applied', '')();
        })
        .catch(() => {
          toast('Failure', 5000, 'Failed to apply', '')();
        });
  }

  return {
    isLoading: firstLoading,
    bountyList: bountyList.filter(item => item.status === 'open'),
    archivedBounties: bountyList.filter(item => item.status === 'archived'),
    getFilteredList,
    createBounty,
    createSubmission,
    updateBounty,
    removeBounty,
    archiveBounty,
    unarchiveBounty
  };
}