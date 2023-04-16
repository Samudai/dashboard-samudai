import { DiscussionEnums, DiscussionResponse } from '@samudai_xyz/gateway-consumer-types';

export const discussionMock: DiscussionResponse = {
    category: DiscussionEnums.DiscussionCategory.PROJECT,
    category_id: 'sdsds',
    closed: false,
    closed_on: 'sd',
    created_at: '2023-03-01T20:49:47.616Z',
    created_by: {
        member_id: 'sddsds',
        username: 'daymere',
        name: 'Daymere (Ivan)',
        profile_picture: '/img/icons/user-3.png',
    },
    dao_id: 'dsdsd',
    discussion_id: 'asdasda',
    messages: [],
    participants: [],
    topic: 'Lorem ipsum sit dolor',
    updated_at: '2023-04-01T18:49:47.616Z',
    updated_by: 'dasdsa',
    description:
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. ',
    opted_in: false,
    proposal_id: 'dqwdqwdqwd',
    message_count: 0,
};
