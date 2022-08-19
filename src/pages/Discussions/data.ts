export interface DiscussionTypeItem {
  id: string;
  title: string;
  replice: number;
  author: {
    id: string;
    name: string;
    avatar: string;
  }
  created_at: string;
  members: string[]
}

export interface DiscussionType {
  id: string;
  topic: string;
  list: DiscussionTypeItem[]
}

const data: DiscussionType[] = [
  {
    id: '1',
    topic: 'Sleep app project',
    list: [
      {
        id: '1',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 23,
        author: {
          id: "1",
          name: "Phyllis Hall",
          avatar: "/mockup/img/user-1.png"
        },
        created_at: '2022-08-19T11:50:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png"
        ]
      },{
        id: '2',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 14,
        author: {
          id: "2",
          name: "Andrew Hall",
          avatar: "/mockup/img/user-2.png"
        },
        created_at: '2022-08-19T11:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      },{
        id: '3',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 104,
        author: {
          id: "3",
          name: "Anna Williams",
          avatar: "/mockup/img/user-3.png"
        },
        created_at: '2022-08-19T11:57:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png"
        ]
      },{
        id: '4',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 2,
        author: {
          id: "2",
          name: "Alex Hall",
          avatar: "/mockup/img/user-5.png"
        },
        created_at: '2022-08-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      },{
        id: '5',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 21,
        author: {
          id: "2",
          name: "Alex Hall",
          avatar: "/mockup/img/user-5.png"
        },
        created_at: '2022-08-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      },{
        id: '6',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 210,
        author: {
          id: "2",
          name: "Alena Williams",
          avatar: "/mockup/img/user-2.png"
        },
        created_at: '2022-07-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png"
        ]
      },{
        id: '7',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 11,
        author: {
          id: "2",
          name: "Diana Walker",
          avatar: "/mockup/img/user-3.png"
        },
        created_at: '2022-05-19T15:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png"
        ]
      },
    ]
  },
  {
    id: '2',
    topic: 'Design Project',
    list: [
      {
        id: '1',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 23,
        author: {
          id: "1",
          name: "Phyllis Hall",
          avatar: "/mockup/img/user-1.png"
        },
        created_at: '2022-08-19T11:50:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png"
        ]
      },{
        id: '2',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 14,
        author: {
          id: "2",
          name: "Andrew Hall",
          avatar: "/mockup/img/user-2.png"
        },
        created_at: '2022-08-19T11:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      },{
        id: '3',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 104,
        author: {
          id: "3",
          name: "Anna Williams",
          avatar: "/mockup/img/user-3.png"
        },
        created_at: '2022-08-19T11:57:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png"
        ]
      },{
        id: '4',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 2,
        author: {
          id: "2",
          name: "Alex Hall",
          avatar: "/mockup/img/user-5.png"
        },
        created_at: '2022-08-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      },{
        id: '5',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 21,
        author: {
          id: "2",
          name: "Alex Hall",
          avatar: "/mockup/img/user-5.png"
        },
        created_at: '2022-08-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      }
    ]
  }, {
    id: '3',
    topic: 'Fitness app Project',
    list: [
      {
        id: '1',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 23,
        author: {
          id: "1",
          name: "Phyllis Hall",
          avatar: "/mockup/img/user-1.png"
        },
        created_at: '2022-08-19T11:50:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png"
        ]
      }, {
        id: '2',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 2,
        author: {
          id: "2",
          name: "Alex Hall",
          avatar: "/mockup/img/user-5.png"
        },
        created_at: '2022-08-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      },{
        id: '3',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 21,
        author: {
          id: "2",
          name: "Alex Hall",
          avatar: "/mockup/img/user-5.png"
        },
        created_at: '2022-08-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      }
    ]
  }, {
    id: '4',
    topic: 'Dev app Project',
    list: [
      {
        id: '1',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 104,
        author: {
          id: "3",
          name: "Anna Williams",
          avatar: "/mockup/img/user-3.png"
        },
        created_at: '2022-08-19T11:57:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png"
        ]
      },{
        id: '2',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 2,
        author: {
          id: "2",
          name: "Alex Hall",
          avatar: "/mockup/img/user-5.png"
        },
        created_at: '2022-08-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      },{
        id: '3',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 21,
        author: {
          id: "2",
          name: "Alex Hall",
          avatar: "/mockup/img/user-5.png"
        },
        created_at: '2022-08-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
        ]
      },{
        id: '4',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 210,
        author: {
          id: "2",
          name: "Alena Williams",
          avatar: "/mockup/img/user-2.png"
        },
        created_at: '2022-07-19T05:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png"
        ]
      },{
        id: '7',
        title: 'I live in any area that drives experience — whether it’s initial exploration, critically...',
        replice: 11,
        author: {
          id: "2",
          name: "Diana Walker",
          avatar: "/mockup/img/user-3.png"
        },
        created_at: '2022-05-19T15:25:46.927Z',
        members: [
          "/mockup/img/user-1.png",
          "/mockup/img/user-2.png",
          "/mockup/img/user-3.png",
          "/mockup/img/user-4.png",
          "/mockup/img/user-5.png"
        ]
      },
    ]
  }
];

export default data;