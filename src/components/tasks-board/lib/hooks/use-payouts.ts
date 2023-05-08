import { useCreatePayoutMutation, useDeletePayoutMutation, useUpdatePayoutMutation } from "store/services/projects/totalProjects";
import { toast } from "utils/toast";
import { IPayoutRequest } from "store/services/projects/model";
import { useLazyGetSubTaskDetailsQuery, useLazyGetTaskDetailsQuery } from "store/services/projects/tasks";
import { useEffect, useState } from "react";
import { IMember } from "@samudai_xyz/gateway-consumer-types/dist/types/project/types";
import { useTypedDispatch } from "hooks/useStore";
import { updatePayoutList } from "store/features/projects/projectSlice";

interface IData {
    title: string;
    assignees: IMember[];
} 

export const usePayouts = (link?: {
    type: 'task' | 'subtask',
    id: string
  }) => {
  const [data, setData] = useState<IData>({
    title: '',
    assignees: []
  });

  const dispatch = useTypedDispatch();
	const [ createPayout ] = useCreatePayoutMutation();
	const [ updatePayout ] = useUpdatePayoutMutation();
  const [ deletePayout ] = useDeletePayoutMutation();
  const [ getTaskDetails ] = useLazyGetTaskDetailsQuery();
  const [ getSubTaskDetails ] = useLazyGetSubTaskDetailsQuery();

  const fetchData = async () => {
    if (link && link.type === 'task') {
      getTaskDetails(link.id)
      .unwrap()
      .then((res) => {
        dispatch(updatePayoutList(res.data?.payout || []));
        setData({
            title: res.data?.title || '',
            assignees: res.data?.assignees || []
        })
      })
    } else if (link && link.type === 'subtask') {
      getSubTaskDetails(link.id)
      .unwrap()
      .then((res) => {
        dispatch(updatePayoutList(res.data?.payout || []));
        setData({
            title: res.data?.title || '',
            assignees: res.data?.assignees || []
        })
      })
    }
  };

	const addPayout = async (payout: IPayoutRequest) => {
		const payload = { payout };

		try {
				await createPayout(payload).unwrap();
        fetchData();
        toast('Success', 5000, 'Payout added successfully', '')();
		} catch (error) {
				toast('Failure', 5000, 'Failed to add payout', '')();
		}
	};

  const editPayout = async (payout: IPayoutRequest) => {
    const payload = { payout };

		try {
				await updatePayout(payload).unwrap();
        fetchData();
        toast('Success', 5000, 'Payout updated successfully', '')();
		} catch (error) {
				toast('Failure', 5000, 'Failed to update payout', '')();
		}
	};

  const removePayout = async (payoutId: string) => {
    try {
				await deletePayout(payoutId).unwrap();
        fetchData();
        toast('Success', 5000, 'Payout removed successfully', '')();
		} catch (error) {
				toast('Failure', 5000, 'Failed to remove payout', '')();
		}
	};

  useEffect(() => {
    fetchData();
  }, [link?.id])
    
	return {
    data,
		addPayout,
    editPayout,
    removePayout,
	};
};
