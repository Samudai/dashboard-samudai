import { ITemporaryTaskItem } from './../types';
import { IMember } from 'utils/types/User';

export interface SortByStatus {
    column: string;
    items: ITemporaryTaskItem[];
}

export interface GroupByContributor {
    contributor: IMember;
    type: 'contributor';
    items: ITemporaryTaskItem[];
}

export interface GroupByDepartment {
    department: string;
    type: 'department';
    items: ITemporaryTaskItem[];
}

export interface GroupByStatus {
    type: 'status';
    items: ITemporaryTaskItem[];
}

export const sortTasksByOrder = (arr: ITemporaryTaskItem[]) => {
    return arr.sort((item1, item2) => item1.position - item2.position);
};

export const sortTasksByStatus = (columns: SortByStatus[], arr: ITemporaryTaskItem[]) => {
    const groups: SortByStatus[] = columns.map((col) => ({ column: col.column, items: [] }));

    for (let item of arr) {
        let group = groups.find((g) => g.column === item.status);
        if (group) {
            group.items.push(item);
        } else {
            groups.push({
                column: item.status,
                items: [item],
            });
        }
    }

    return groups.map((i) => ({ ...i, items: sortTasksByOrder(i.items) }));
};

export const getDynamicColumns = (arr: ITemporaryTaskItem[]) => {
    const columns: SortByStatus[] = [];

    for (let item of arr) {
        let group = columns.find((g) => g.column === item.status);
        if (!group) {
            columns.push({ column: item.status, items: [] });
        }
    }

    return columns;
};

export const groupTasksByStatus = (columns: SortByStatus[], arr: ITemporaryTaskItem[]) => {
    const groups = sortTasksByStatus(columns, arr).map((i) => ({
        ...i,
        type: 'status',
    }));

    return [{ items: groups }];
};

export const groupTasksByContributor = (columns: SortByStatus[], arr: ITemporaryTaskItem[]) => {
    const groups: GroupByContributor[] = [];

    for (let item of arr) {
        let group = groups.find((g) => g.contributor.member_id === item.created_by.member_id);
        if (group) {
            group.items.push(item);
        } else {
            groups.push({
                contributor: item.created_by,
                type: 'contributor',
                items: [item],
            });
        }
    }

    return groups.map((g) => ({ ...g, items: sortTasksByStatus(columns, g.items) }));
};

export const groupTasksByDepartment = (columns: SortByStatus[], arr: ITemporaryTaskItem[]) => {
    const groups: GroupByDepartment[] = [];

    for (let item of arr) {
        for (let department of item.departments) {
            let group = groups.find((g) => g.department === department.label);
            if (group) {
                group.items.push(item);
            } else {
                groups.push({
                    department: department.label,
                    type: 'department',
                    items: [item],
                });
            }
        }
    }

    return groups.map((g) => ({ ...g, items: sortTasksByStatus(columns, g.items) }));
};
