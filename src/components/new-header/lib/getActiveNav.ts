import { HeaderNavSubLinkPayload, getHeaderNav } from './getHeaderNav';

export const getActiveNav = (pathname: string, payload?: HeaderNavSubLinkPayload) => {
    for (let group of getHeaderNav()) {
        for (let link of group.sublinks) {
            let href = link.getHref(payload);
            if (pathname.startsWith(href)) {
                let groupName = group.name;
                let links = group.sublinks.slice()
                return {
                    groupName,
                    links,
                };
            }
        }
    }

    return {
        groupName: '',
        links: [],
    };
};
