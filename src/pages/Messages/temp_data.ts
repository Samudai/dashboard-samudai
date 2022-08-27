import { IMessage } from 'types/Chat';

export const data: IMessage[] = [
  {
    id: '1',
    user: {
      id: '1',
      avatar: '/img/icons/user-1.png',
      name: 'Alena Willams',
    },
    text: 'Hello! How are you today? 😍',
    attachments: [],
    readed: false,
    reply: [],
    updated_at: new Date(Date.now() - 1000 * 600).toISOString(),
    created_at: new Date(Date.now() - 1000 * 600).toISOString(),
  },
  {
    id: '2',
    user: {
      id: '2',
      avatar: '/img/icons/user-2.png',
      name: 'Phylp Marvin',
    },
    text: 'Hello! I’m good! How are you today?',
    attachments: [],
    readed: true,
    reply: [
      {
        id: '1',
        user: {
          id: '1',
          avatar: '/img/icons/user-2.png',
          name: 'Alena Willams',
        },
        text: 'Hello! How are you today? 😍',
        attachments: [],
        readed: false,
        reply: [],
        updated_at: new Date(Date.now() - 1000 * 600).toISOString(),
        created_at: new Date(Date.now() - 1000 * 600).toISOString(),
      },
    ],
    updated_at: new Date(Date.now() - 1000 * 550).toISOString(),
    created_at: new Date(Date.now() - 1000 * 550).toISOString(),
  }, {
    id: '1',
    user: {
      id: '1',
      avatar: '/img/icons/user-1.png',
      name: 'Alena Willams',
    },
    text: '',
    attachments: [
      {
        id: "1",
        name: "Presentation.mp4",
        size: "489KB",
        url: "/mockup/img/attachment-1.png"
      }, {
        id: "2",
        name: "Reference.jpeg",
        size: "489KB",
        url: "/mockup/img/attachment-2.png"
      },
    ],
    readed: false,
    reply: [],
    updated_at: new Date(Date.now() - 1000 * 400).toISOString(),
    created_at: new Date(Date.now() - 1000 * 400).toISOString(),
  },
];
