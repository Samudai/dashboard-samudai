import { IMember } from 'utils/types/User';
import { ITemporaryTaskItem } from './../types';

interface GroupByStatusType {
    column: string;
    items: ITemporaryTaskItem[];
}

interface GroupByContributor {
    contributor: IMember;
    items: ITemporaryTaskItem[];
}

interface GroupByDepartment {
    department: string;
    items: ITemporaryTaskItem[];
}

export const groupTasksByStatus = (arr: ITemporaryTaskItem[]) => {
    const groups: GroupByStatusType[] = [];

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

    return groups;
};

export const groupTasksByContributor = (arr: ITemporaryTaskItem[]) => {
    const groups: GroupByContributor[] = [];

    for(let item of arr) {
        let group = groups.find(g => g.contributor.member_id === item.created_by.member_id);
        if(group) {
            group.items.push(item); 
        } else {
            groups.push({
                contributor: item.created_by,
                items: [item]
            });
        }
    }

    return groups;
}

export const groupTasksByDepartment = (arr: ITemporaryTaskItem[]) => {
    const groups: GroupByDepartment[] = [];

    for(let item of arr) {
        for(let department of item.departments) {
            let group = groups.find(g => g.department === department.label);
            if(group) {
                group.items.push(item);
            } else {
                groups.push({
                    department: department.label,
                    items: [item]
                })
            }
        }
    }

    return groups;
}