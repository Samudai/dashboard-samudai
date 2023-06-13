export const getDiscoveryDaoSort = () => ({
    'Team Members': [
        { name: 'Low to High', value: 'members' },
        { name: 'High to Low', value: '-members' },
    ]
});

export const getDiscoveryContributorSort = () => ({
    'Created At': [
        { name: 'Old to New', value: 'createdAt' },
        { name: 'New to Old', value: '-createdAt' },
    ]
});