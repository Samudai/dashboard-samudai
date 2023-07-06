import { useMemo } from 'react';
import { AccessEnums } from '@samudai_xyz/gateway-consumer-types';
import { selectTrialDashboard } from 'store/features/Onboarding/slice';
import {
    changeContributorProgress,
    changeDaoProgress,
    selectAccess,
    selectActiveDao,
    selectMember,
} from 'store/features/common/slice';
import { useGetDaoProgressQuery } from 'store/services/Dao/dao';
import { useGetContributorProgressQuery } from 'store/services/userProfile/userProfile';
import { getMemberId } from 'utils/utils';
import { useTypedDispatch, useTypedSelector } from './useStore';

export const useProgress = () => {
    const activeDao = useTypedSelector(selectActiveDao);
    const accessDao = useTypedSelector(selectAccess);
    const accountData = useTypedSelector(selectMember);
    const memberType = localStorage.getItem('account_type');
    const dispatch = useTypedDispatch();
    const memberid = getMemberId();
    const trialDashboard = useTypedSelector(selectTrialDashboard);

    const { data: daoProgressResponse } = useGetDaoProgressQuery(activeDao!, {
        skip: !activeDao && accessDao !== AccessEnums.AccessType.MANAGE_DAO,
    });

    const { data: contributorProgressResponse } = useGetContributorProgressQuery(memberid!, {
        skip: !memberid,
    });

    const daoProgress = useMemo(() => {
        let level = 0;
        const daoProgressData = daoProgressResponse?.data?.items;
        if (daoProgressData) {
            // if (
            //     daoProgressData.invite_members &&
            //     memberType === 'admin' &&
            //     !!activeDao &&
            //     accessDao === AccessEnums.AccessType.MANAGE_DAO &&
            //     accountData &&
            //     !accountData.data?.subdomain
            // ) {
            //     subdomainModal.open({
            //         type: 'dao',
            //     });
            // }
            dispatch(changeDaoProgress({ daoProgress: daoProgressData }));
            Object.values(daoProgressData).forEach((item) => {
                if (item) level = level + 1;
                else return;
            });
        }
        return level + 1;
    }, [daoProgressResponse, accountData, memberType]);

    const contributorProgress = useMemo(() => {
        let level = 0;
        const contributorProgressData = contributorProgressResponse?.data?.items;
        if (contributorProgressData) {
            // if (
            //     contributorProgressData.invite_members &&
            //     memberType === 'contributor' &&
            //     accountData &&
            //     !accountData.data?.subdomain
            // ) {
            //     subdomainModal.open({
            //         type: 'contributor',
            //     });
            // }
            dispatch(changeContributorProgress({ contributorProgress: contributorProgressData }));
            Object.values(contributorProgressData).forEach((item) => {
                if (item) level = level + 1;
                else return;
            });
        }
        return level + 1;
    }, [contributorProgressResponse, accountData, memberType]);

    return {
        daoProgress,
        contributorProgress,
        trialDashboard,
    };
};