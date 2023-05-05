import { selectActiveDao } from 'store/features/common/slice';
import {
    useLazyGetOpenBountiesQuery,
    useLazyGetPublicOpportunitiesQuery,
} from 'store/services/jobs/totalJobs';
import { useTypedSelector } from 'hooks/useStore';
import { JobType, OpportunityResponse } from 'utils/types/Jobs';
import { useState, useEffect } from 'react';

export const useFetchJobs = () => {
    const daoid: string = useTypedSelector(selectActiveDao);
    const [jobsList, setJobsList] = useState<OpportunityResponse[]>([] as OpportunityResponse[]);
    const [bountyList, setBountyList] = useState<OpportunityResponse[]>(
        [] as OpportunityResponse[]
    );
    const [getPublicJobs] = useLazyGetPublicOpportunitiesQuery();
    const [getOpenBounties] = useLazyGetOpenBountiesQuery();

    const fetchJobs = async () => {
        const res = await getPublicJobs(undefined, true).unwrap();
        const res2 = await getOpenBounties(undefined, true).unwrap();
        setJobsList(res.data.opportunities || []);
        const bounties = res2?.data?.bounty?.map((b) => {
            return { ...b, type: JobType.BOUNTY };
        });
        setBountyList(bounties);
        console.log(res);
    };

    useEffect(() => {
        fetchJobs();
    }, [daoid]);

    return {
        jobsList,
        bountyList
    };
};
