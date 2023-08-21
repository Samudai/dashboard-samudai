import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { DiscoveryFilterInputs } from '../../types';
import { DAOView, MemberResponse } from '@samudai_xyz/gateway-consumer-types';
import {
    useLazyDiscoveryDaoQuery,
    useLazyDiscoveryMemberQuery,
    useLazyGetFavDaosQuery,
    useLazyGetMostActiveContributorQuery,
    useLazyGetMostActiveDaoQuery,
    useLazyGetMostViewedContributorQuery,
    useLazyGetMostViewedDaoQuery,
} from 'store/services/Discovery/Discovery';
import { toast } from 'utils/toast';
import { Roles } from 'utils/types/User';
import { getMemberId, getQueryParam } from 'utils/utils';

const getRole = (role?: string) => {
    switch ((role || '').toLowerCase()) {
        case Roles.ADMIN.toLowerCase():
            return Roles.ADMIN;
        case Roles.CONTRIBUTOR.toLowerCase():
            return Roles.CONTRIBUTOR;
        case Roles.CAPTAIN.toLowerCase():
            return Roles.CAPTAIN;
        default:
            return Roles.ADMIN;
    }
};

interface MostData {
    dao: string;
    contributor: string;
}

export const useFetchDiscovery = (filter: DiscoveryFilterInputs) => {
    const [daoData, setDaoData] = useState<DAOView[]>([]);
    const [memberData, setMemberData] = useState<MemberResponse[]>([]);
    const [favDaos, setFavDaos] = useState<any>({});
    const [loading, setLoading] = useState<boolean>(false);
    const [mostActive, setMostActive] = useState<MostData>({
        dao: '',
        contributor: ''
    });
    const [mostViewed, setMostViewed] = useState<MostData>({
        dao: '',
        contributor: ''
    });
    
    const { role: discoveryRole, daoid } = useParams<{ role: string; daoid: string }>();
    const role = useMemo(() => getRole(discoveryRole), [discoveryRole]);
    const [getDiscoveryDao] = useLazyDiscoveryDaoQuery();
    const [getDiscoveryMember] = useLazyDiscoveryMemberQuery();
    const [getFavoriteDaos] = useLazyGetFavDaosQuery();
    const [getMostActiveDao] = useLazyGetMostActiveDaoQuery();
    const [getMostViewedDao] = useLazyGetMostViewedDaoQuery();
    const [getMostActiveContributor] = useLazyGetMostActiveContributorQuery();
    const [getMostViewedContributor] = useLazyGetMostViewedContributorQuery();
    const memberId = getMemberId();

    const getDaoQueryParam = (filter: DiscoveryFilterInputs) => {
        return getQueryParam({
            query: filter.search,
            tags: filter.tags,
            open_to_collaboration: filter.open_to_collaborate ? filter.open_to_collaborate : null,
            sort: filter?.daoSort,
        })
    }

    const getContributorQueryParam = (filter: DiscoveryFilterInputs) => {
        return getQueryParam({
            query: filter.search,
            tags: filter.tags,
            skills: filter.skills,
            open_for_opportunity: filter.open_for_opportunity ? filter.open_for_opportunity : null,
            sort: filter?.contributorSort,
        })
    }

    const fetchDao = async () => {
        if (filter.search.length > 0 && filter.search.length < 2) return;
        try {
            const res = await getDiscoveryDao({
                memberId,
                filter: getDaoQueryParam(filter)
            }).unwrap();
            const res3 = await getFavoriteDaos(memberId).unwrap();
            setDaoData(res?.data?.daos || ([] as DAOView[]));
            const daoToFavMap = res3?.data?.favourite_list?.reduce((acc: any, dao: any) => {
                acc[dao?.dao_id] = dao?.favourite_id;
                return acc;
            }, {});
            setFavDaos(daoToFavMap || {});
        } catch (err) {
            toast('Failure', 5000, 'Error in fetching discovery data', '');
        }
    };

    const fetchMembers = async () => {
        if (filter.search.length > 0 && filter.search.length < 2) return;
        try {
            const res2 = await getDiscoveryMember({
                memberId,
                filter: getContributorQueryParam(filter),
            }).unwrap();
            setMemberData(res2?.data || ([] as MemberResponse[]));
        } catch (err) {
            toast('Failure', 5000, 'Error in fetching discovery data', '');
        }
    };

    const fetchStatusDetails = async () => {
        await getMostActiveDao().unwrap().then(res => 
            setMostActive(data => ({...data, dao: res.data?.link_id || ''}))
        )
        await getMostViewedDao().unwrap().then(res => 
            setMostViewed(data => ({...data, dao: res.data?.link_id || ''}))
        )
        await getMostActiveContributor().unwrap().then(res => 
            setMostActive(data => ({...data, contributor: res.data?.link_id || ''}))
        )
        await getMostViewedContributor().unwrap().then(res => 
            setMostViewed(data => ({...data, contributor: res.data?.link_id || ''}))
        )
    }

    const rearrangedDaoData = useMemo(() => {
        const checkList = [mostActive.dao, mostViewed.dao];
        const newDaoData = [...daoData];
        return newDaoData.sort((a, b) => {
            const aIndex = checkList.indexOf(a.dao_id);
            const bIndex = checkList.indexOf(b.dao_id);

            if (aIndex !== -1 && bIndex !== -1) {
                return aIndex - bIndex;
            }
            if (aIndex !== -1) {
                return -1;
            }
            if (bIndex !== -1) {
                return 1;
            }
            return 0;
        })
    }, [daoData, mostActive, mostViewed])

    const rearrangedContributorData = useMemo(() => {
        const checkList = [mostActive.contributor, mostViewed.contributor];
        const newMemberData = [...memberData];
        return newMemberData.sort((a, b) => {
            const aIndex = checkList.indexOf(a.member_id);
            const bIndex = checkList.indexOf(b.member_id);

            if (aIndex !== -1 && bIndex !== -1) {
                return aIndex - bIndex;
            }
            if (aIndex !== -1) {
                return -1;
            }
            if (bIndex !== -1) {
                return 1;
            }
            return 0;
        })
    }, [memberData, mostActive, mostViewed])
    
    useEffect(() => {
        setLoading(true);
        if(role === Roles.ADMIN) fetchDao().finally(() => setLoading(false));
        else fetchMembers().finally(() => setLoading(false))
    }, [daoid, role]);

    useEffect(() => {
        // const timer = setTimeout(() => {
        //     if(role === Roles.ADMIN) fetchDao();
        //     else fetchMembers();
        // }, 500);
        
        // return () => clearTimeout(timer);
        if(role === Roles.ADMIN) fetchDao();
        else fetchMembers();
    }, [filter]);

    useEffect(() => {
        fetchStatusDetails();
    }, []);

    return {
        daoData: rearrangedDaoData,
        favDaos,
        memberData: rearrangedContributorData,
        loading,
        mostActive,
        mostViewed
    };
};
