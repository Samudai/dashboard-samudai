import { HeaderNavSubLinkPayload, getHeaderNav, getProfileNav } from './getHeaderNav';

export const getActiveNav = (pathname: string, payload?: HeaderNavSubLinkPayload) => {
    for (let group of [...getHeaderNav(), getProfileNav()]) {
        for (let link of group.sublinks) {
            let href = link.getHref(payload);
            let similar = link.exact ? pathname === href : pathname.startsWith(href);
            if (similar) {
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
