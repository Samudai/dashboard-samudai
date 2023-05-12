import { useEffect, useMemo, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { DiscoveryFilterInputs } from '../../types';
import { DiscoverDAOResponse, DiscoverMemberResponse } from '@samudai_xyz/gateway-consumer-types';
import {
    useLazyDiscoveryDaoQuery,
    useLazyDiscoveryMemberQuery,
    useLazyGetFavDaosQuery,
} from 'store/services/Discovery/Discovery';
import { toast } from 'utils/toast';
import { Roles } from 'utils/types/User';
import { getMemberId } from 'utils/utils';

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

export const useFetchDiscovery = (filter: DiscoveryFilterInputs) => {
    const { role: discoveryRole, daoid } = useParams<{ role: string; daoid: string }>();
    const [daoData, setDaoData] = useState<DiscoverDAOResponse[]>([]);
    const [memberData, setMemberData] = useState<DiscoverMemberResponse[]>([]);
    const [favDaos, setFavDaos] = useState<any>({});
    const role = useMemo(() => getRole(discoveryRole), [discoveryRole]);
    const [loading, setLoading] = useState<boolean>(false);
    const [getDiscoveryDao] = useLazyDiscoveryDaoQuery();
    const [getDiscoveryMember] = useLazyDiscoveryMemberQuery();
    const [getFavoriteDaos] = useLazyGetFavDaosQuery();

    const fetchDao = async () => {
        if (filter.search.length > 1 && filter.search.length < 3) return;
        try {
            const res = await getDiscoveryDao(
                !!filter.search ? `query=${filter.search}` : ''
            ).unwrap();
            const res3 = await getFavoriteDaos(getMemberId()).unwrap();
            setDaoData(res?.data || ([] as DiscoverDAOResponse[]));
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
        if (filter.search.length > 1 && filter.search.length < 3) return;
        try {
            const res2 = await getDiscoveryMember(!!filter.search ? `query=${filter.search}` : '').unwrap();
            setMemberData(res2?.data || ([] as DiscoverMemberResponse[]));
        } catch (err) {
            toast('Failure', 5000, 'Error in fetching discovery data', '');
        }
    };
    
    useEffect(() => {
        setLoading(true);
        if(role === Roles.ADMIN) fetchDao().finally(() => setLoading(false));
        else fetchMembers().finally(() => setLoading(false))
    }, [daoid, role]);

    useEffect(() => {
        const timer = setTimeout(() => {
            if(role === Roles.ADMIN) fetchDao();
            else fetchMembers();
        }, 500);
        
        return () => clearTimeout(timer);
    }, [filter]);

    return {
        daoData,
        favDaos,
        memberData,
        loading
    };
};
