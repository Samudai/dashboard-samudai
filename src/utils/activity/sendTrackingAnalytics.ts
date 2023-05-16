import { Activity } from '@samudai_xyz/gateway-consumer-types/';
import axios from 'axios';
import store from 'store/store';


export type AnalyticsRequest = {
    dao_id: string;
    member_id: string;
};

const getAction =  () => {
    const tags: string = '';



    return tags;
}


export const sendTrackingAnalytics = async (data: AnalyticsRequest, type?: string, extras?: any) => {
    const url = `${process.env.REACT_APP_GATEWAY}api/dao/analytics/dao/add`;

    const res = await axios.post(
        url,
        { analytics: { ...data } },
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('jwt')}`,
                daoid: store.getState().commonReducer.activeDao,
            },
        }
    );

    window.analytics.track('User Activity', {
        click: '<<type: string>>',
        id: '<<type: string>>',
        location: '<<type: string>>',
        daoid: '<<type: string>>',
        memberid: '<<type: string>>',
        projectid: '<<type: string>>',
        metadata: '<<type: string>>',
    });

};