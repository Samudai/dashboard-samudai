import { DAOView } from "@samudai_xyz/gateway-consumer-types";
import { useTypedSelector } from "hooks/useStore";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { selectAccessList, selectDaoList } from "store/features/common/slice";
import { useLazyGetDaoByDaoIdQuery } from "store/services/Dao/dao";
import { useGetReviewQuery } from "store/services/Dashboard/dashboard";
import { useGetOpportunityByDAOIdQuery } from "store/services/jobs/totalJobs";

const useFetchDao = () => {
    const [daoData, setDaoData] = useState<DAOView>();

    const {id} = useParams();
    const daoList = useTypedSelector(selectDaoList);
    const accessList = useTypedSelector(selectAccessList);
    const [getDao, {isLoading}] = useLazyGetDaoByDaoIdQuery();
    const {data: jobsData, isLoading: jobsLoading} = useGetOpportunityByDAOIdQuery(id!, {skip: !id});
    const {data: reviewData, isLoading: reviewLoading} = useGetReviewQuery(id!, {skip: !id});

    const isMember = useMemo(() => {
        if (daoList.find(dao => dao.id === id)) return true
        return false;
    }, [id, daoList])

    const isAdmin = useMemo(() => {
        if (id && accessList[id]) return true
        return false;
    }, [id, accessList])

    useEffect(() => {
        if (id) {
            getDao(id)
                .unwrap()
                .then(res => setDaoData(res.data?.dao))
        }
    }, [id])

    return {
        daoData,
        isMember,
        jobsList: jobsData?.data.opportunities || [],
        reviewList: reviewData?.data || [],
        loading: isLoading,
        jobsLoading,
        reviewLoading
    }
}

export default useFetchDao;