import { IMember } from 'utils/types/User';
import { ITemporaryTaskItem } from '../types';

export interface SortByStatus {
    column: string;
    items: ITemporaryTaskItem[];
}

export interface GroupByContributor {
    contributor: IMember;
    type: 'contributor';
    data: ITemporaryTaskItem[];
}

export interface GroupByDepartment {
    department: string;
    type: 'department';
    data: ITemporaryTaskItem[];
}

export interface GroupByStatus {
    type: 'status';
    data: ITemporaryTaskItem[];
}

export const countAllTasks = (data: SortByStatus[]) => {
    return data.reduce((acc, item) => acc + item.items.length, 0);
}

export const sortTasksByOrder = (arr: ITemporaryTaskItem[]) => {
    return arr.sort((item1, item2) => item1.position - item2.position);
};

export const sortTasksByStatus = (columns: SortByStatus[], arr: ITemporaryTaskItem[]) => {
    const groups: SortByStatus[] = columns.map((col) => ({
        column: col.column,
        items: [],
    }));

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

    return groups.map((item) => ({ ...item, items: sortTasksByOrder(item.items) }));
};

export const getDynamicColumns = (arr: ITemporaryTaskItem[]) => {
    const columns: Omit<SortByStatus, 'type'>[] = [];

    for (let item of arr) {
        let group = columns.find((g) => g.column === item.status);
        if (!group) {
            columns.push({ column: item.status, items: [] });
        }
    }

    return columns;
};

export const groupByStatus = (columns: SortByStatus[], arr: ITemporaryTaskItem[]) => {
    const data = sortTasksByStatus(columns, arr);
    return [{ data, type: 'status' as const }];
};

export const groupByContributor = (columns: SortByStatus[], arr: ITemporaryTaskItem[]) => {
    const groups: GroupByContributor[] = [];

    for (let item of arr) {
        let group = groups.find((g) => g.contributor.member_id === item.created_by.member_id);
        if (group) {
            group.data.push(item);
        } else {
            groups.push({
                contributor: item.created_by,
                data: [item],
                type: 'contributor',
            });
        }
    }

    return groups.map((item) => ({ ...item, data: sortTasksByStatus(columns, item.data) }));
};

export const groupByDepartment = (columns: SortByStatus[], arr: ITemporaryTaskItem[]) => {
    const groups: GroupByDepartment[] = [];

    for (let item of arr) {
        for (let department of item.departments) {
            let group = groups.find((g) => g.department === department.label);
            if (group) {
                group.data.push(item);
            } else {
                groups.push({
                    department: department.label,
                    type: 'department',
                    data: [item],
                });
            }
        }
    }
    
    return groups.map((item) => ({ ...item, data: sortTasksByStatus(columns, item.data) }));
};
