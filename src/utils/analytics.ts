import { UserActivityRequest, sendTrackingAnalytics } from 'utils/activity/sendTrackingAnalytics';


const getPageId = () => {
    let el = document.querySelector('[data-analytics-page]') as HTMLElement | null;
    if (!el) return null;
    return el.dataset.analyticsPage;
};

const getParentId = (element: HTMLElement): string | null => {
    let currentElement = element.parentElement;
    while (currentElement) {
        if (currentElement.hasAttribute('data-analytics-parent')) {
            return currentElement.getAttribute('data-analytics-parent');
        }
        currentElement = currentElement.parentElement;
    }
    return null;
};

export const onClick = (ev: MouseEvent) => {
    let target = ev.target as HTMLElement;
    let analyticsEl = target.closest('[data-analytics-click]') as HTMLElement | null;
    if (analyticsEl) {
        const pageId = getPageId();
        const parentId = getParentId(analyticsEl);
        if (!pageId || !parentId) return;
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