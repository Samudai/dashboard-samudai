export interface DiscoverySortType {
    name: string;
    value: string | number;
}

export interface DiscoveryFilterRange {
    label: string;
    min?: number;
    max?: number;
}

export interface DiscoveryFilterInputs {
    search: string;
    open_to_collaborate: boolean;
    dao_types: string[];
    tags: string[];
    members: DiscoveryFilterRange[];
    sort: DiscoverySortType;
}