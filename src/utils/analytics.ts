import { UserActivityRequest, sendTrackingAnalytics } from 'utils/activity/sendTrackingAnalytics';

const getPageId = () => {
    let el = document.querySelector('[data-analytics-page]') as HTMLElement | null;
    if (!el) return null;
    return el.dataset.analyticsPage;
};

const getParentId = () => {
    let el = document.querySelector('[data-analytics-parent]') as HTMLElement | null;
    if (!el) return null;
    return el.dataset.analyticsParent;
};

export const onClick = (ev: MouseEvent) => {
    let target = ev.target as HTMLElement;
    let analyticsEl = target.closest('[data-analytics-click]') as HTMLElement | null;
    if (analyticsEl) {
        const pageId = getPageId();
        const parentId = getParentId();
        if (!pageId) return;
        if (!parentId) return;
        let clickId = analyticsEl.dataset.analyticsClick;
        const data: UserActivityRequest = {
            page_id: pageId,
            element_id: clickId!,
            parent_id: parentId,
        };
        sendTrackingAnalytics({ data: data });

        // alert(
        //     JSON.stringify(
        //         {
        //             page_id: pageId,
        //             element_id: clickId,
        //             parent_id: parentId,
        //         },
        //         null,
        //         2
        //     )
        // );
    }
};
