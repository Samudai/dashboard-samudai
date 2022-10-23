import mixpanel from 'mixpanel-browser';

// or with require() syntax:
// const mixpanel = require('mixpanel-browser');

// Enabling the debug mode flag is useful during implementation,
// but it's recommended you remove it for production

mixpanel.init('d3c8c4bfe02b244b7bfa81cdf1190405', {
  debug: true,
});

export default mixpanel;
