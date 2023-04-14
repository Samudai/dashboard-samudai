import { ITemporaryTaskItem } from './../types';

export const getMockTasks = (): ITemporaryTaskItem[] => ([
    {
        task_id: 'sdsd',
        created_by: {
            member_id: 'dsds',
            username: 'daymere',
            name: "Daymere(Ivan)",
            profile_picture: '/img/icons/user-4.png'
        },
        departments: [
            { value: '1', label: 'Design' },
            { value: '2', label: 'Development' },
        ],
        title: 'Adaptive Version',
        status: 'Backlog',
    }, {
        task_id: 'sdsd1',
        created_by: {
            member_id: 'dsds',
            username: 'daymere',
            name: "Daymere(Ivan)",
            profile_picture: '/img/icons/user-4.png'
        },
        departments: [
            { value: '1', label: 'Design' },
        ],
        title: 'Mockups',
        status: 'Backlog',
    }, {
        task_id: 'sdsd2',
        created_by: {
            member_id: 'dsds',
            username: 'Ann',
            name: "Anastasia",
            profile_picture: '/img/icons/user-2.png'
        },
        departments: [
            { value: '1', label: 'Design' },
            { value: '4', label: 'Animation' },
        ],
        title: 'Stylegiude Updates',
        status: 'To Do',
    }, {
        task_id: 'sdsd3',
        created_by: {
            member_id: 'dsds',
            username: 'Ann',
            name: "Anastasia",
            profile_picture: '/img/icons/user-2.png'
        },
        departments: [
            { value: '3', label: 'Animationd' },
        ],
        title: 'Animationd',
        status: 'To Do',
    }, {
        task_id: 'sdsd4',
        created_by: {
            member_id: 'dsds',
            username: 'alen',
            name: "Alena Williams",
            profile_picture: '/img/icons/user-1.png'
        },
        departments: [
            { value: '6', label: 'Someelse' },
            { value: '7', label: 'Dev' },
        ],
        title: 'Adaptive Version',
        status: 'In Progress',
    }, {
        task_id: 'sdsd5',
        created_by: {
            member_id: 'qdwqdqw',
            username: 'alen',
            name: "Phylp Marvin",
            profile_picture: '/img/icons/user-2.png'
        },
        departments: [
            { value: '7', label: 'Dev' },
        ],
        title: 'Adaptive Version',
        status: 'In Progress',
    },{
        task_id: 'sdsd6',
        created_by: {
            member_id: 'qdwqdqw',
            username: 'alen',
            name: "Phylp Marvin",
            profile_picture: '/img/icons/user-2.png'
        },
        departments: [
            { value: '1', label: 'Design' },
        ],
        title: 'Adaptive Version',
        status: 'Done',
    }, {
        task_id: 'sdsd7',
        created_by: {
            member_id: 'qdwqdqw',
            username: 'alen',
            name: "Anastasia",
            profile_picture: '/img/icons/user-3.png'
        },
        departments: [
            { value: '2', label: 'Development' },
        ],
        title: 'Not Adaptive Version',
        status: 'Done',
    },
])