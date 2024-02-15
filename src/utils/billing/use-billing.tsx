import {
    useLazyGetManageSubscriptionQuery,
    useGetUsedLimitCountQuery,
    useGetFirstTimeCheckoutMutation,
    useSubmitCancellationFeedbackMutation,
} from 'store/services/Billing/billing';
import { cancellationFeedbackRequest } from 'store/services/Billing/model';
import { useParams } from 'react-router-dom';
import { toast } from 'utils/toast';
import { useEffect } from 'react';
import { useTypedDispatch, useTypedSelector } from 'hooks/useStore';
import {
    addUsedLimitCount,
    selectBillingUrl,
    selectCurrSubscription,
    addCurrSubscription,
    addBillingUrl,
    selectUsedLimitCount,
} from 'store/features/billing/billingSlice';
import { getMemberId } from 'utils/utils';
import { selectMemberEmail } from 'store/features/common/slice';
import { useLazyGetDaoByDaoIdQuery } from 'store/services/Dao/dao';

export const useBilling = () => {
    const { daoid } = useParams();
    const billingUrl = useTypedSelector(selectBillingUrl);
    const email = useTypedSelector(selectMemberEmail);
    const currSubscription = useTypedSelector(selectCurrSubscription);
    const usedLimitCount = useTypedSelector(selectUsedLimitCount);
    const dispatch = useTypedDispatch();

    const { data: usedLimitCountData, refetch } = useGetUsedLimitCountQuery(daoid!, {
        skip: !daoid,
    });
    const [getManageSubscription] = useLazyGetManageSubscriptionQuery();
    const [getFirstTimeCheckout] = useGetFirstTimeCheckoutMutation();
    const [submitFeedback] = useSubmitCancellationFeedbackMutation();
    const [daoData] = useLazyGetDaoByDaoIdQuery();

    const fetchBillingUrl = async () => {
        if (billingUrl) return window.open(billingUrl, '_blanl');
        if (!daoid) return;
        const url = await getManageSubscription(daoid)
            .unwrap()
            .then((res) => res.data?.url)
            .catch((err) => {
                console.log(err);
                toast('Failure', 5000, 'Something went wrong', '')();
            });

        if (url) {
            dispatch(addBillingUrl(url));
            window.open(url, '_blank');
        } else {
            toast('Failure', 5000, 'Something went wrong', '')();
        }
    };

    const fetchFirstBillingUrl = async (
        isAnnual: boolean,
        priceTier: 'small' | 'medium' | 'enterprise'
    ) => {
        if (!daoid) return;
        const url = await getFirstTimeCheckout({
            daoId: daoid,
            memberId: getMemberId(),
            billing: isAnnual ? 'yearly' : 'monthly',
            customerEmail: email!,
            priceTier,
        })
            .unwrap()
            .then((res) => res.data?.url)
            .catch((err) => {
                console.log(err);
                toast('Failure', 5000, 'Something went wrong', '')();
            });

        if (url) {
            window.open(url, '_blank');
        } else {
            toast('Failure', 5000, 'Something went wrong', '')();
        }
    };

    const submitCancellationFeedback = async (
        feedback: string,
        quantity: number,
        alternative?: string
    ) => {
        if (!daoid) return;
        const payload: cancellationFeedbackRequest = {
            feedback: {
                member_id: getMemberId(),
                dao_id: daoid,
                feedback: feedback,
                subscriptionQty: quantity,
                alternative: alternative,
            },
        };
        await submitFeedback(payload)
            .then(() => {
                toast(
                    'Success',
                    5000,
                    'Feedback submitted successfully',
                    'Redirecting to billing page'
                )();
                fetchBillingUrl();
            })
            .catch((err) => {
                console.log(err);
                toast('Failure', 5000, 'Something went wrong', '')();
            });
    };

    const fetchSubscription = async () => {
        if (currSubscription) return;
        try {
            const data = await daoData(daoid!).unwrap();
            if (data.data?.dao.subscription) {
                dispatch(addCurrSubscription(data.data?.dao.subscription));
            }
        } catch (e) {
            console.error(e);
        }
    };

    useEffect(() => {
        if (usedLimitCountData?.data) {
            dispatch(addUsedLimitCount(usedLimitCountData.data));
        }
    }, [usedLimitCountData]);

    useEffect(() => {
        if (daoid) {
            refetch();
            fetchSubscription();
        }
    }, [daoid]);

    return {
        currSubscription,
        usedLimitCount,
        fetchBillingUrl,
        fetchFirstBillingUrl,
        submitCancellationFeedback,
    };
};
